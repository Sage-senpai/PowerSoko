from decimal import Decimal

import requests
from django.conf import settings
from django.core.cache import cache

WEATHER_CACHE_KEY = "pricing:weather"
# Cached rather than fetched per-request, so a seller isn't shown a different
# suggested price every time they adjust the form.
WEATHER_CACHE_SECONDS = 600
WEATHER_API_URL = "https://api.openweathermap.org/data/2.5/weather"


class WeatherUnavailable(Exception):
    """The weather API isn't configured or couldn't be reached."""


def get_current_weather():
    cached = cache.get(WEATHER_CACHE_KEY)
    if cached is not None:
        return cached

    if not settings.WEATHER_API_KEY:
        raise WeatherUnavailable("WEATHER_API_KEY is not configured.")

    try:
        response = requests.get(
            WEATHER_API_URL,
            params={
                "lat": settings.LOCATION_LAT,
                "lon": settings.LOCATION_LON,
                "appid": settings.WEATHER_API_KEY,
            },
            timeout=5,
        )
        response.raise_for_status()
    except requests.RequestException as exc:
        raise WeatherUnavailable(str(exc)) from exc

    data = response.json()
    weather = {
        "cloud_cover_pct": data.get("clouds", {}).get("all", 0),
        "condition": (data.get("weather") or [{}])[0].get("main", "Unknown"),
    }
    cache.set(WEATHER_CACHE_KEY, weather, WEATHER_CACHE_SECONDS)
    return weather


def price_multiplier(cloud_cover_pct):
    """More cloud cover means scarcer solar supply that day, so nudge price up.

    Clamped to a modest band (PRICING_MIN/MAX_MULTIPLIER) so weather informs
    the suggestion rather than swinging it wildly.
    """
    cloud_cover_pct = max(0, min(100, cloud_cover_pct))
    span = settings.PRICING_MAX_MULTIPLIER - settings.PRICING_MIN_MULTIPLIER
    return round(
        settings.PRICING_MIN_MULTIPLIER + (cloud_cover_pct / 100) * span, 3
    )


def suggest_price_tokens(energy_wh):
    """Returns (suggested_price_tokens, weather, multiplier) for the given energy_wh."""
    weather = get_current_weather()
    multiplier = price_multiplier(weather["cloud_cover_pct"])
    base = Decimal(str(energy_wh)) * Decimal(str(settings.PRICING_BASE_TOKENS_PER_WH))
    suggested = (base * Decimal(str(multiplier))).quantize(Decimal("0.01"))
    return suggested, weather, multiplier

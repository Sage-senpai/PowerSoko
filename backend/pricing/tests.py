from decimal import Decimal
from unittest.mock import patch

import requests
from django.contrib.auth import get_user_model
from django.core.cache import cache
from django.test import override_settings
from rest_framework.test import APITestCase

from .services import WeatherUnavailable, get_current_weather, price_multiplier

User = get_user_model()


class PriceMultiplierTests(APITestCase):
    def test_clear_sky_gives_the_minimum_multiplier(self):
        with override_settings(PRICING_MIN_MULTIPLIER=0.85, PRICING_MAX_MULTIPLIER=1.25):
            self.assertEqual(price_multiplier(0), 0.85)

    def test_full_cloud_cover_gives_the_maximum_multiplier(self):
        with override_settings(PRICING_MIN_MULTIPLIER=0.85, PRICING_MAX_MULTIPLIER=1.25):
            self.assertEqual(price_multiplier(100), 1.25)

    def test_multiplier_is_clamped_to_the_valid_range(self):
        with override_settings(PRICING_MIN_MULTIPLIER=0.85, PRICING_MAX_MULTIPLIER=1.25):
            self.assertEqual(price_multiplier(-10), 0.85)
            self.assertEqual(price_multiplier(150), 1.25)


class GetCurrentWeatherTests(APITestCase):
    def setUp(self):
        cache.clear()

    def tearDown(self):
        cache.clear()

    @override_settings(WEATHER_API_KEY="")
    def test_raises_when_api_key_missing(self):
        with self.assertRaises(WeatherUnavailable):
            get_current_weather()

    @override_settings(WEATHER_API_KEY="test-key")
    @patch("pricing.services.requests.get")
    def test_raises_when_request_fails(self, mock_get):
        mock_get.side_effect = requests.ConnectionError("boom")
        with self.assertRaises(WeatherUnavailable):
            get_current_weather()

    @override_settings(WEATHER_API_KEY="test-key")
    @patch("pricing.services.requests.get")
    def test_parses_cloud_cover_and_condition(self, mock_get):
        mock_get.return_value.json.return_value = {
            "clouds": {"all": 40},
            "weather": [{"main": "Clouds"}],
        }
        mock_get.return_value.raise_for_status.return_value = None

        weather = get_current_weather()

        self.assertEqual(weather["cloud_cover_pct"], 40)
        self.assertEqual(weather["condition"], "Clouds")

    @override_settings(WEATHER_API_KEY="test-key")
    @patch("pricing.services.requests.get")
    def test_caches_the_result_between_calls(self, mock_get):
        mock_get.return_value.json.return_value = {
            "clouds": {"all": 10},
            "weather": [{"main": "Clear"}],
        }
        mock_get.return_value.raise_for_status.return_value = None

        get_current_weather()
        get_current_weather()

        mock_get.assert_called_once()


class SuggestedPriceViewTests(APITestCase):
    def setUp(self):
        cache.clear()
        self.user = User.objects.create_user(
            username="amina@example.com",
            email="amina@example.com",
            password="supersecret123",
        )
        self.client.force_authenticate(self.user)

    def tearDown(self):
        cache.clear()

    def test_requires_authentication(self):
        self.client.force_authenticate(None)
        response = self.client.get("/api/pricing/suggested-price/?energy_wh=500")
        self.assertEqual(response.status_code, 401)

    def test_requires_energy_wh(self):
        response = self.client.get("/api/pricing/suggested-price/")
        self.assertEqual(response.status_code, 400)

    def test_rejects_non_numeric_energy_wh(self):
        response = self.client.get("/api/pricing/suggested-price/?energy_wh=abc")
        self.assertEqual(response.status_code, 400)

    def test_rejects_zero_or_negative_energy_wh(self):
        response = self.client.get("/api/pricing/suggested-price/?energy_wh=0")
        self.assertEqual(response.status_code, 400)

    @override_settings(WEATHER_API_KEY="")
    def test_returns_friendly_error_when_weather_unavailable(self):
        response = self.client.get("/api/pricing/suggested-price/?energy_wh=500")
        self.assertEqual(response.status_code, 400)

    @override_settings(
        WEATHER_API_KEY="test-key",
        PRICING_BASE_TOKENS_PER_WH=0.05,
        PRICING_MIN_MULTIPLIER=0.85,
        PRICING_MAX_MULTIPLIER=1.25,
    )
    @patch("pricing.services.requests.get")
    def test_computes_suggested_price_from_weather(self, mock_get):
        mock_get.return_value.json.return_value = {
            "clouds": {"all": 0},
            "weather": [{"main": "Clear"}],
        }
        mock_get.return_value.raise_for_status.return_value = None

        response = self.client.get("/api/pricing/suggested-price/?energy_wh=500")

        self.assertEqual(response.status_code, 200)
        # 500 Wh * 0.05 tokens/Wh * 0.85 (clear sky, minimum multiplier) = 21.25
        self.assertEqual(Decimal(response.data["suggested_price_tokens"]), Decimal("21.25"))
        self.assertEqual(response.data["price_multiplier"], 0.85)
        self.assertEqual(response.data["weather_condition"], "Clear")
        self.assertEqual(response.data["cloud_cover_pct"], 0)

from decimal import Decimal, InvalidOperation

from rest_framework import permissions
from rest_framework.exceptions import ValidationError
from rest_framework.response import Response
from rest_framework.views import APIView

from .services import WeatherUnavailable, suggest_price_tokens


class SuggestedPriceView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        raw_energy_wh = request.query_params.get("energy_wh")
        if not raw_energy_wh:
            raise ValidationError({"energy_wh": "This query parameter is required."})

        try:
            energy_wh = Decimal(raw_energy_wh)
        except InvalidOperation:
            raise ValidationError({"energy_wh": "Must be a number."})

        if energy_wh <= 0:
            raise ValidationError({"energy_wh": "Must be greater than zero."})

        try:
            suggested_price, weather, multiplier = suggest_price_tokens(energy_wh)
        except WeatherUnavailable:
            raise ValidationError(
                "Weather data is temporarily unavailable; set your own price."
            )

        return Response(
            {
                "energy_wh": energy_wh,
                "suggested_price_tokens": suggested_price,
                "price_multiplier": multiplier,
                "weather_condition": weather["condition"],
                "cloud_cover_pct": weather["cloud_cover_pct"],
            }
        )

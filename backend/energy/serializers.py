from rest_framework import serializers

from .models import EnergyReading


class EnergyReadingSerializer(serializers.ModelSerializer):
    class Meta:
        model = EnergyReading
        fields = [
            "id",
            "device",
            "generated_wh",
            "consumed_wh",
            "battery_reserve_wh",
            "recorded_at",
        ]
        read_only_fields = ["id", "recorded_at"]


class EnergySummarySerializer(serializers.Serializer):
    generated_wh = serializers.DecimalField(max_digits=10, decimal_places=3)
    consumed_wh = serializers.DecimalField(max_digits=10, decimal_places=3)
    surplus_wh = serializers.DecimalField(max_digits=10, decimal_places=3)
    token_balance = serializers.DecimalField(max_digits=12, decimal_places=2)

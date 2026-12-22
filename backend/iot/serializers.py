from rest_framework import serializers

from energy.models import EnergyReading

from .models import Device


class DeviceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Device
        fields = ["id", "name", "status", "last_reading_w", "last_seen"]
        read_only_fields = ["id", "status", "last_reading_w", "last_seen"]


class DeviceReadingSerializer(serializers.Serializer):
    """Payload an ESP32 node posts after each sensor sample."""

    device_name = serializers.CharField(max_length=120)
    username = serializers.CharField(max_length=150)
    power_w = serializers.DecimalField(max_digits=10, decimal_places=3)
    generated_wh = serializers.DecimalField(max_digits=10, decimal_places=3, default=0)
    consumed_wh = serializers.DecimalField(max_digits=10, decimal_places=3, default=0)
    battery_reserve_wh = serializers.DecimalField(max_digits=10, decimal_places=3, default=0)

    def create(self, validated_data):
        from django.contrib.auth import get_user_model
        from django.utils import timezone

        User = get_user_model()
        user = User.objects.get(username=validated_data["username"])
        device, _ = Device.objects.get_or_create(
            user=user, name=validated_data["device_name"]
        )
        device.status = Device.Status.ONLINE
        device.last_reading_w = validated_data["power_w"]
        device.last_seen = timezone.now()
        device.save()

        return EnergyReading.objects.create(
            user=user,
            device=device,
            generated_wh=validated_data["generated_wh"],
            consumed_wh=validated_data["consumed_wh"],
            battery_reserve_wh=validated_data["battery_reserve_wh"],
        )

from django.conf import settings
from django.db import models


class EnergyReading(models.Model):
    """A single generation/consumption sample for a household, typically
    reported by an ESP32 device via the iot app."""

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="energy_readings"
    )
    device = models.ForeignKey(
        "iot.Device", on_delete=models.SET_NULL, null=True, blank=True, related_name="readings"
    )
    generated_wh = models.DecimalField(max_digits=10, decimal_places=3, default=0)
    consumed_wh = models.DecimalField(max_digits=10, decimal_places=3, default=0)
    battery_reserve_wh = models.DecimalField(max_digits=10, decimal_places=3, default=0)
    recorded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-recorded_at"]

    def __str__(self):
        return f"{self.user} @ {self.recorded_at}"

    @property
    def surplus_wh(self):
        return max(self.generated_wh - self.consumed_wh - self.battery_reserve_wh, 0)

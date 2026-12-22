from django.conf import settings
from django.db import models


class Device(models.Model):
    class Status(models.TextChoices):
        ONLINE = "online", "Online"
        OFFLINE = "offline", "Offline"

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="devices"
    )
    name = models.CharField(max_length=120)
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.OFFLINE)
    last_reading_w = models.DecimalField(max_digits=10, decimal_places=3, default=0)
    last_seen = models.DateTimeField(null=True, blank=True)

    class Meta:
        unique_together = ["user", "name"]

    def __str__(self):
        return self.name

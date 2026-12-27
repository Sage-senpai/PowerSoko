from django.conf import settings
from django.db import models


class Listing(models.Model):
    class Status(models.TextChoices):
        AVAILABLE = "available", "Available"
        # Buyer has paid; the consumer's branch is authorised for
        # distribution but the sensor hasn't confirmed delivery yet.
        AUTHORIZED = "authorized", "Authorized"
        # Sensors confirmed the energy actually flowed to the consumer.
        DELIVERED = "delivered", "Delivered"
        CANCELLED = "cancelled", "Cancelled"

    producer = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="listings"
    )
    consumer = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="purchases",
    )
    energy_wh = models.DecimalField(max_digits=10, decimal_places=3)
    price_tokens = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.AVAILABLE)
    created_at = models.DateTimeField(auto_now_add=True)
    authorized_at = models.DateTimeField(null=True, blank=True)
    delivered_at = models.DateTimeField(null=True, blank=True)
    delivered_wh = models.DecimalField(max_digits=10, decimal_places=3, null=True, blank=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.producer} - {self.energy_wh} Wh ({self.status})"

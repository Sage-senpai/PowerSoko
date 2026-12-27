from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    class Role(models.TextChoices):
        PRODUCER = "producer", "Producer"
        CONSUMER = "consumer", "Consumer"
        PROSUMER = "prosumer", "Prosumer"

    household_name = models.CharField(max_length=120, blank=True)
    role = models.CharField(max_length=10, choices=Role.choices, default=Role.PROSUMER)

    def __str__(self):
        return self.household_name or self.username

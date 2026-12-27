from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.test import APITestCase

from energy.models import EnergyReading

from .models import Device

User = get_user_model()


class DeviceReadingIngestTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(username="alice", password="testpass123")

    def post_reading(self, **headers):
        return self.client.post(
            "/api/iot/readings/",
            {
                "device_name": "esp32-1",
                "username": "alice",
                "power_w": 12.5,
                "generated_wh": 40,
                "consumed_wh": 10,
                "battery_reserve_wh": 5,
            },
            **headers,
        )

    def test_reading_rejected_without_device_key(self):
        response = self.post_reading()
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)
        self.assertEqual(Device.objects.count(), 0)

    def test_reading_rejected_with_wrong_device_key(self):
        response = self.post_reading(HTTP_X_DEVICE_KEY="wrong-key")
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_reading_creates_device_and_energy_reading(self):
        response = self.post_reading(HTTP_X_DEVICE_KEY="change-me-device-key")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

        device = Device.objects.get(user=self.user, name="esp32-1")
        self.assertEqual(device.status, Device.Status.ONLINE)
        self.assertEqual(float(device.last_reading_w), 12.5)

        reading = EnergyReading.objects.get(user=self.user)
        self.assertEqual(float(reading.generated_wh), 40)
        self.assertEqual(float(reading.consumed_wh), 10)


class DeviceListTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(username="alice", password="testpass123")
        self.other_user = User.objects.create_user(username="bob", password="testpass123")
        Device.objects.create(user=self.user, name="esp32-1")
        Device.objects.create(user=self.other_user, name="esp32-2")

    def test_list_only_returns_own_devices(self):
        self.client.force_authenticate(user=self.user)
        response = self.client.get("/api/iot/devices/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]["name"], "esp32-1")

    def test_can_register_a_new_device(self):
        self.client.force_authenticate(user=self.user)
        response = self.client.post("/api/iot/devices/", {"name": "esp32-garage"})
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(
            Device.objects.filter(user=self.user, name="esp32-garage").exists()
        )

    def test_cannot_spoof_status_on_registration(self):
        self.client.force_authenticate(user=self.user)
        response = self.client.post(
            "/api/iot/devices/",
            {"name": "esp32-spoof", "status": "online", "last_reading_w": 999},
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        device = Device.objects.get(user=self.user, name="esp32-spoof")
        self.assertEqual(device.status, Device.Status.OFFLINE)
        self.assertEqual(device.last_reading_w, 0)

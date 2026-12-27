from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.test import APITestCase

from wallet.models import Wallet

from .models import EnergyReading

User = get_user_model()


class EnergySummaryTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(username="alice", password="testpass123")
        self.client.force_authenticate(user=self.user)

    def test_summary_requires_authentication(self):
        self.client.force_authenticate(user=None)
        response = self.client.get("/api/energy/summary/")
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_summary_with_no_readings(self):
        response = self.client.get("/api/energy/summary/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["generated_wh"], "0.000")
        self.assertEqual(response.data["surplus_wh"], "0.000")

    def test_summary_aggregates_readings_and_computes_surplus(self):
        EnergyReading.objects.create(
            user=self.user, generated_wh=40, consumed_wh=10, battery_reserve_wh=5
        )
        EnergyReading.objects.create(
            user=self.user, generated_wh=20, consumed_wh=5, battery_reserve_wh=5
        )
        Wallet.objects.create(user=self.user, balance=12)

        response = self.client.get("/api/energy/summary/")

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["generated_wh"], "60.000")
        self.assertEqual(response.data["consumed_wh"], "15.000")
        # (40-10-5) + (20-5-5) = 25 + 10 = 35
        self.assertEqual(response.data["surplus_wh"], "35.000")
        self.assertEqual(response.data["token_balance"], "12.00")

    def test_summary_only_includes_own_readings(self):
        other_user = User.objects.create_user(username="bob", password="testpass123")
        EnergyReading.objects.create(user=other_user, generated_wh=100, consumed_wh=0)

        response = self.client.get("/api/energy/summary/")
        self.assertEqual(response.data["generated_wh"], "0.000")

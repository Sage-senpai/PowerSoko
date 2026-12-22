from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.test import APITestCase

from wallet.models import Wallet

from .models import Listing

User = get_user_model()


class MarketplaceFlowTests(APITestCase):
    def setUp(self):
        self.producer = User.objects.create_user(username="alice", password="testpass123")
        self.consumer = User.objects.create_user(username="bob", password="testpass123")
        Wallet.objects.create(user=self.producer, balance=0)
        Wallet.objects.create(user=self.consumer, balance=100)

    def auth_as(self, user):
        self.client.force_authenticate(user=user)

    def create_listing(self):
        self.auth_as(self.producer)
        response = self.client.post(
            "/api/marketplace/listings/", {"energy_wh": 25, "price_tokens": 5}
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        return Listing.objects.get()

    def test_listing_appears_in_available_list(self):
        self.create_listing()
        self.auth_as(self.consumer)
        response = self.client.get("/api/marketplace/listings/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]["status"], "available")

    def test_producer_cannot_buy_own_listing(self):
        listing = self.create_listing()
        response = self.client.post(f"/api/marketplace/listings/{listing.id}/purchase/")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_purchase_fails_with_insufficient_balance(self):
        listing = self.create_listing()
        Wallet.objects.filter(user=self.consumer).update(balance=1)
        self.auth_as(self.consumer)
        response = self.client.post(f"/api/marketplace/listings/{listing.id}/purchase/")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_purchase_moves_tokens_and_authorizes_listing(self):
        listing = self.create_listing()
        self.auth_as(self.consumer)
        response = self.client.post(f"/api/marketplace/listings/{listing.id}/purchase/")

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["status"], "authorized")

        listing.refresh_from_db()
        self.assertEqual(listing.status, Listing.Status.AUTHORIZED)
        self.assertEqual(listing.consumer_id, self.consumer.id)

        self.producer.wallet.refresh_from_db()
        self.consumer.wallet.refresh_from_db()
        self.assertEqual(self.producer.wallet.balance, 5)
        self.assertEqual(self.consumer.wallet.balance, 95)

    def test_sold_out_listing_cannot_be_purchased_twice(self):
        listing = self.create_listing()
        self.auth_as(self.consumer)
        self.client.post(f"/api/marketplace/listings/{listing.id}/purchase/")

        other_buyer = User.objects.create_user(username="carol", password="testpass123")
        Wallet.objects.create(user=other_buyer, balance=100)
        self.auth_as(other_buyer)
        response = self.client.post(f"/api/marketplace/listings/{listing.id}/purchase/")

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_confirm_delivery_requires_device_key(self):
        listing = self.create_listing()
        self.auth_as(self.consumer)
        self.client.post(f"/api/marketplace/listings/{listing.id}/purchase/")
        self.client.force_authenticate(user=None)

        response = self.client.post(
            f"/api/marketplace/listings/{listing.id}/confirm-delivery/",
            {"delivered_wh": 24.8},
        )
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_confirm_delivery_completes_listing(self):
        listing = self.create_listing()
        self.auth_as(self.consumer)
        self.client.post(f"/api/marketplace/listings/{listing.id}/purchase/")
        self.client.force_authenticate(user=None)

        response = self.client.post(
            f"/api/marketplace/listings/{listing.id}/confirm-delivery/",
            {"delivered_wh": 24.8},
            HTTP_X_DEVICE_KEY="change-me-device-key",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["status"], "delivered")

        listing.refresh_from_db()
        self.assertEqual(listing.status, Listing.Status.DELIVERED)
        self.assertEqual(float(listing.delivered_wh), 24.8)

    def test_confirm_delivery_rejects_listing_not_yet_authorized(self):
        listing = self.create_listing()
        response = self.client.post(
            f"/api/marketplace/listings/{listing.id}/confirm-delivery/",
            {"delivered_wh": 24.8},
            HTTP_X_DEVICE_KEY="change-me-device-key",
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

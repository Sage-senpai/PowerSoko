from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Transaction, Wallet

User = get_user_model()


class WalletTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(username="alice", password="testpass123")
        self.client.force_authenticate(user=self.user)

    def test_wallet_is_created_on_first_access(self):
        self.assertFalse(Wallet.objects.filter(user=self.user).exists())
        response = self.client.get("/api/wallet/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["balance"], "0.00")
        self.assertTrue(Wallet.objects.filter(user=self.user).exists())

    def test_transactions_are_scoped_to_user(self):
        wallet = Wallet.objects.create(user=self.user, balance=10)
        Transaction.objects.create(wallet=wallet, amount=10, description="Top up")

        other_user = User.objects.create_user(username="bob", password="testpass123")
        other_wallet = Wallet.objects.create(user=other_user, balance=5)
        Transaction.objects.create(wallet=other_wallet, amount=5, description="Other")

        response = self.client.get("/api/wallet/transactions/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]["description"], "Top up")

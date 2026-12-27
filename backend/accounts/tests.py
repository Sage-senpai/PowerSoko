from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.test import APITestCase

User = get_user_model()


class RegistrationTests(APITestCase):
    def test_register_creates_user_wallet_and_token(self):
        response = self.client.post(
            "/api/auth/register/",
            {
                "username": "amina",
                "email": "amina@example.com",
                "password": "testpass123",
                "household_name": "Household A",
                "role": "prosumer",
            },
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertIn("token", response.data)
        self.assertEqual(response.data["user"]["household_name"], "Household A")

        user = User.objects.get(username="amina")
        self.assertTrue(hasattr(user, "wallet"))
        self.assertEqual(user.wallet.balance, 0)

    def test_register_rejects_invalid_role(self):
        response = self.client.post(
            "/api/auth/register/",
            {
                "username": "bob",
                "email": "bob@example.com",
                "password": "testpass123",
                "role": "not-a-real-role",
            },
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_register_rejects_duplicate_username(self):
        self.client.post(
            "/api/auth/register/",
            {"username": "amina", "email": "a@a.com", "password": "testpass123"},
        )
        response = self.client.post(
            "/api/auth/register/",
            {"username": "amina", "email": "a2@a.com", "password": "testpass123"},
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)


class LoginTests(APITestCase):
    def setUp(self):
        self.client.post(
            "/api/auth/register/",
            {"username": "amina", "email": "a@a.com", "password": "testpass123"},
        )

    def test_login_with_correct_credentials(self):
        response = self.client.post(
            "/api/auth/login/", {"username": "amina", "password": "testpass123"}
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("token", response.data)

    def test_login_with_wrong_password_fails(self):
        response = self.client.post(
            "/api/auth/login/", {"username": "amina", "password": "wrong"}
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)


class MeTests(APITestCase):
    def test_me_requires_authentication(self):
        response = self.client.get("/api/users/me/")
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_me_returns_current_user(self):
        register = self.client.post(
            "/api/auth/register/",
            {"username": "amina", "email": "a@a.com", "password": "testpass123"},
        )
        token = register.data["token"]
        response = self.client.get(
            "/api/users/me/", HTTP_AUTHORIZATION=f"Token {token}"
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["username"], "amina")

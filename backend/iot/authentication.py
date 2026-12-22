from django.conf import settings
from rest_framework import authentication, exceptions


class DeviceKeyAuthentication(authentication.BaseAuthentication):
    """Lets ESP32 devices authenticate with a shared API key instead of a
    per-user token, since the device itself has no login session."""

    def authenticate(self, request):
        key = request.headers.get("X-Device-Key")
        if not key or key != settings.IOT_DEVICE_API_KEY:
            raise exceptions.AuthenticationFailed("Missing or invalid device key.")
        return (None, None)

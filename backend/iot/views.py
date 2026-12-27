from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from .authentication import DeviceKeyAuthentication
from .models import Device
from .serializers import DeviceReadingSerializer, DeviceSerializer


class DeviceListView(generics.ListCreateAPIView):
    serializer_class = DeviceSerializer

    def get_queryset(self):
        return Device.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class DeviceReadingIngestView(APIView):
    """Endpoint the ESP32 firmware posts sensor samples to."""

    authentication_classes = [DeviceKeyAuthentication]
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = DeviceReadingSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(status=status.HTTP_201_CREATED)

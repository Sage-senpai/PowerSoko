from django.urls import path

from .views import DeviceListView, DeviceReadingIngestView

urlpatterns = [
    path("iot/devices/", DeviceListView.as_view(), name="device-list"),
    path("iot/readings/", DeviceReadingIngestView.as_view(), name="device-reading-ingest"),
]

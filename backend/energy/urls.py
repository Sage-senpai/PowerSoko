from django.urls import path

from .views import EnergySummaryView

urlpatterns = [
    path("energy/summary/", EnergySummaryView.as_view(), name="energy-summary"),
]

from django.urls import path

from .views import (
    ListingDeliveryConfirmationView,
    ListingListCreateView,
    ListingPurchaseView,
)

urlpatterns = [
    path("marketplace/listings/", ListingListCreateView.as_view(), name="listing-list"),
    path(
        "marketplace/listings/<int:pk>/purchase/",
        ListingPurchaseView.as_view(),
        name="listing-purchase",
    ),
    path(
        "marketplace/listings/<int:pk>/confirm-delivery/",
        ListingDeliveryConfirmationView.as_view(),
        name="listing-confirm-delivery",
    ),
]

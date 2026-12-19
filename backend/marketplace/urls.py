from django.urls import path

from .views import ListingListCreateView, ListingPurchaseView

urlpatterns = [
    path("marketplace/listings/", ListingListCreateView.as_view(), name="listing-list"),
    path(
        "marketplace/listings/<int:pk>/purchase/",
        ListingPurchaseView.as_view(),
        name="listing-purchase",
    ),
]

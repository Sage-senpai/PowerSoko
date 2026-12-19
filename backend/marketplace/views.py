from django.db import transaction
from django.utils import timezone
from rest_framework import generics, status
from rest_framework.exceptions import ValidationError
from rest_framework.response import Response
from rest_framework.views import APIView

from wallet.models import Transaction, Wallet

from .models import Listing
from .serializers import CreateListingSerializer, ListingSerializer


class ListingListCreateView(generics.ListCreateAPIView):
    queryset = Listing.objects.filter(status=Listing.Status.AVAILABLE)

    def get_serializer_class(self):
        if self.request.method == "POST":
            return CreateListingSerializer
        return ListingSerializer

    def perform_create(self, serializer):
        serializer.save(producer=self.request.user)


class ListingPurchaseView(APIView):
    def post(self, request, pk):
        try:
            listing = Listing.objects.select_for_update().get(
                pk=pk, status=Listing.Status.AVAILABLE
            )
        except Listing.DoesNotExist:
            raise ValidationError("This listing is no longer available.")

        if listing.producer_id == request.user.id:
            raise ValidationError("You cannot purchase your own listing.")

        with transaction.atomic():
            buyer_wallet, _ = Wallet.objects.get_or_create(user=request.user)
            seller_wallet, _ = Wallet.objects.get_or_create(user=listing.producer)

            if buyer_wallet.balance < listing.price_tokens:
                raise ValidationError("Insufficient token balance.")

            buyer_wallet.balance -= listing.price_tokens
            seller_wallet.balance += listing.price_tokens
            buyer_wallet.save()
            seller_wallet.save()

            Transaction.objects.create(
                wallet=buyer_wallet,
                amount=-listing.price_tokens,
                description=f"Purchased {listing.energy_wh} Wh from {listing.producer}",
            )
            Transaction.objects.create(
                wallet=seller_wallet,
                amount=listing.price_tokens,
                description=f"Sold {listing.energy_wh} Wh to {request.user}",
            )

            listing.status = Listing.Status.SOLD
            listing.consumer = request.user
            listing.sold_at = timezone.now()
            listing.save()

        return Response(ListingSerializer(listing).data, status=status.HTTP_200_OK)

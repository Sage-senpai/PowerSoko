from rest_framework import serializers

from .models import Listing


class ListingSerializer(serializers.ModelSerializer):
    household_name = serializers.CharField(source="producer.household_name", read_only=True)

    class Meta:
        model = Listing
        fields = [
            "id",
            "household_name",
            "energy_wh",
            "price_tokens",
            "status",
            "created_at",
            "authorized_at",
            "delivered_at",
            "delivered_wh",
        ]
        read_only_fields = fields


class CreateListingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Listing
        fields = ["energy_wh", "price_tokens"]


class DeliveryConfirmationSerializer(serializers.Serializer):
    delivered_wh = serializers.DecimalField(max_digits=10, decimal_places=3)

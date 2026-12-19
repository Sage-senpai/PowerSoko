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
        ]
        read_only_fields = ["id", "status", "created_at", "household_name"]


class CreateListingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Listing
        fields = ["energy_wh", "price_tokens"]

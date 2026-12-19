from django.db.models import Sum
from rest_framework.response import Response
from rest_framework.views import APIView

from wallet.models import Wallet

from .models import EnergyReading
from .serializers import EnergySummarySerializer


class EnergySummaryView(APIView):
    def get(self, request):
        readings = EnergyReading.objects.filter(user=request.user)
        totals = readings.aggregate(
            generated=Sum("generated_wh"), consumed=Sum("consumed_wh")
        )
        generated = totals["generated"] or 0
        consumed = totals["consumed"] or 0
        surplus = sum((r.surplus_wh for r in readings), start=0)
        wallet, _ = Wallet.objects.get_or_create(user=request.user)

        data = {
            "generated_wh": generated,
            "consumed_wh": consumed,
            "surplus_wh": surplus,
            "token_balance": wallet.balance,
        }
        return Response(EnergySummarySerializer(data).data)

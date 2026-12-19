from django.urls import path

from .views import TransactionListView, WalletView

urlpatterns = [
    path("wallet/", WalletView.as_view(), name="wallet"),
    path("wallet/transactions/", TransactionListView.as_view(), name="wallet-transactions"),
]

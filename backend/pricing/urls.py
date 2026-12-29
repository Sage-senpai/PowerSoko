from django.urls import path

from .views import SuggestedPriceView

urlpatterns = [
    path("suggested-price/", SuggestedPriceView.as_view()),
]

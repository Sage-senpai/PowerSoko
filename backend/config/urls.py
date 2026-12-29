from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("accounts.urls")),
    path("api/", include("energy.urls")),
    path("api/", include("marketplace.urls")),
    path("api/", include("wallet.urls")),
    path("api/", include("iot.urls")),
    path("api/pricing/", include("pricing.urls")),
]

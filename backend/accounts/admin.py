from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin

from .models import User


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    fieldsets = BaseUserAdmin.fieldsets + (
        ("Power Soko", {"fields": ("household_name", "role")}),
    )
    list_display = ("username", "household_name", "role", "is_staff")

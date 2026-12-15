from django.urls import path

from .views.authentication import create_token, protected_endpoint
from .views.users import create_user

urlpatterns = [
    path("users", create_user),
    path("tokens", create_token),
    path("protected", protected_endpoint),
]

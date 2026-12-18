from django.urls import path

from .views.authentication import create_token, protected_endpoint
from .views.users import create_user, get_user_by_id, get_user_by_email

urlpatterns = [
    path("users", create_user),
    path('users/<int:user_id>', get_user_by_id),
    path('users/email/<str:user_email>', get_user_by_email),
    path("tokens", create_token),
    path("protected", protected_endpoint),
]

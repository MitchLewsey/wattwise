from django.urls import path
from .views.users import create_user
from .views.authentication import create_token, protected_endpoint

urlpatterns = [
    path('users', create_user),
    path('tokens', create_token),
    path('protected', protected_endpoint)
]

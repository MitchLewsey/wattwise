from django.urls import path
from .views import hello_view, return_post

urlpatterns = [
    path('hello/', hello_view),
    path('posts/', return_post),
]

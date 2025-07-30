from django.urls import path
from .views.hello import hello_view
from .views.posts import get_all_posts, create_post
from .views.users import create_user
from .views.authentication import create_token, protected_endpoint

urlpatterns = [
    path('hello/', hello_view),
    path('posts/', get_all_posts),
    path('posts/create/', create_post),
    path('users/', create_user),
    path('token/', create_token),
    path('protected/', protected_endpoint)
]

from django.urls import path
from .views.hello import hello_view
from .views.posts_controller import get_all_posts, create_post

urlpatterns = [
    path('hello/', hello_view),
    path('posts/', get_all_posts),
    path('posts/create', create_post)
]


from django.forms.models import model_to_dict
from django.http import JsonResponse
from .models.post import Post

# Create your views here.

def hello_view(req):
    return JsonResponse({'message': 'Hello World'})

def return_post(request):
    # Create a post
    Post.objects.create(title="Hi", content="Hello world!")

    # Query posts
    posts = Post.objects.all()
    
    # Convert the first post to a dictionary
    post_data = [model_to_dict(post) for post in posts]

    return JsonResponse(post_data, safe=False)




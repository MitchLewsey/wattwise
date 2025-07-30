from ..models.post import Post

# views/posts_controller.py

from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.forms.models import model_to_dict
import json

from ..lib.token import generate_token, token_required

@token_required
@csrf_exempt
def get_all_posts(request):
    if request.method != 'GET':
        return JsonResponse({'error': 'Method not allowed'}, status=405)

    posts = Post.objects.all()
    post_list = [model_to_dict(post) for post in posts]

    # In real apps, get user from request.session or auth
    user_id = request.GET.get('user_id', 1)  # Hardcoded fallback for now
    token = generate_token(user_id)

    return JsonResponse({'posts': post_list, 'token': token})


@token_required
@csrf_exempt
def create_post(request):
    if request.method != 'POST':
        return JsonResponse({'error': 'Method not allowed'}, status=405)

    try:
        data = json.loads(request.body)
        
        post = Post.objects.create(
            title=data['title'],
            message=data['message']  # Changed from 'content' to 'message'
        )

        user_id = data.get('user_id', 1)  # Again, dummy fallback
        token = generate_token(user_id)

        return JsonResponse({'message': 'Post created', 'token': token}, status=201)

    except (KeyError, json.JSONDecodeError) as e:
        return JsonResponse({'error': 'Invalid input'}, status=400)

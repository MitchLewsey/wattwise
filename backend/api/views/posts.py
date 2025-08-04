
import json

from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.forms.models import model_to_dict

from ..lib.token import generate_token, token_required
from ..models.post import Post

@token_required
@csrf_exempt
def posts(request):
    """Handle both GET (get all posts) and POST (create post) requests"""
    
    if request.method == 'GET':
        posts = Post.objects.all()
        post_list = [model_to_dict(post) for post in posts]

        user_id = request.GET.get('user_id', 1)  # Hardcoded fallback for now
        token = generate_token(user_id)

        return JsonResponse({'posts': post_list, 'token': token})
    
    elif request.method == 'POST':
        try:
            data = json.loads(request.body)
            
            post = Post.objects.create(
                title=data['title'],
                message=data['message'] 
            )

            user_id = data.get('user_id', 1)  # Dummy fallback for now
            token = generate_token(user_id)

            return JsonResponse({'message': 'Post created', 'token': token}, status=201)

        except (KeyError, json.JSONDecodeError) as e:
            return JsonResponse({'error': f'Invalid input {e}'}, status=400)
    
    else:
        return JsonResponse({'error': 'Method not allowed'}, status=405)

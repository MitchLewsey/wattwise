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
    print(f"📝 [POSTS] Getting all posts - Method: {request.method}")
    
    if request.method != 'GET':
        print(f"❌ [POSTS] Method not allowed: {request.method}")
        return JsonResponse({'error': 'Method not allowed'}, status=405)

    posts = Post.objects.all()
    post_list = [model_to_dict(post) for post in posts]
    print(f"📋 [POSTS] Found {len(post_list)} posts")

    # In real apps, get user from request.session or auth
    user_id = request.GET.get('user_id', 1)  # Hardcoded fallback for now
    token = generate_token(user_id)
    print(f"✅ [POSTS] Returning posts for user_id: {user_id}")

    return JsonResponse({'posts': post_list, 'token': token})


@token_required
@csrf_exempt
def create_post(request):
    print(f"📝 [POSTS] Creating new post - Method: {request.method}")
    
    if request.method != 'POST':
        print(f"❌ [POSTS] Method not allowed: {request.method}")
        return JsonResponse({'error': 'Method not allowed'}, status=405)

    try:
        data = json.loads(request.body)
        print(f"📄 [POSTS] Creating post with title: {data.get('title', 'No title')}")
        
        post = Post.objects.create(
            title=data['title'],
            content=data['content']
        )
        print(f"✅ [POSTS] Post created with ID: {post.id}")

        user_id = data.get('user_id', 1)  # Again, dummy fallback
        token = generate_token(user_id)
        print(f"🎫 [POSTS] New token generated for user_id: {user_id}")

        return JsonResponse({'message': 'Post created', 'token': token}, status=201)

    except (KeyError, json.JSONDecodeError) as e:
        print(f"❌ [POSTS] Invalid input error: {e}")
        return JsonResponse({'error': 'Invalid input'}, status=400)

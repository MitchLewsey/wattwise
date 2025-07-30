from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json

from ..models.user import User
from ..lib.token import generate_token, token_required

@csrf_exempt
def create_token(request):
    """Login endpoint - equivalent to your Express create_token function"""
    print(f"🔐 [AUTH] Login attempt - Method: {request.method}")
    
    if request.method != 'POST':
        print(f"❌ [AUTH] Method not allowed: {request.method}")
        return JsonResponse({'error': 'Method not allowed'}, status=405)
    
    try:
        data = json.loads(request.body)
        email = data.get('email')
        password = data.get('password')
        
        print(f"📧 [AUTH] Login attempt for email: {email}")
        
        user = User.objects.filter(email=email).first()
        print(f"👤 [AUTH] User found: {user}")
        
        if not user or user.password != password:
            print(f"❌ [AUTH] Invalid credentials for {email}")
            return JsonResponse({'error': 'Invalid credentials'}, status=401)
        
        token = generate_token(user.id)
        print(f"✅ [AUTH] Login successful for user {user.id}, token generated")
        
        return JsonResponse({'token': token})
        
    except (KeyError, json.JSONDecodeError) as e:
        print(f"❌ [AUTH] Invalid input error: {e}")
        return JsonResponse({'error': 'Invalid input'}, status=400)

# Example of how to use the token_required decorator
@csrf_exempt
@token_required
def protected_endpoint(request):
    """
    Example protected endpoint that requires authentication
    This shows how the decorator works - user_id is available in request.user_id
    """
    # The decorator has already verified the token and added user_id to request
    user_id = request.user_id
    
    print(f"🔒 [PROTECTED] Access granted for user_id: {user_id}")
    
    return JsonResponse({
        'message': 'You are authenticated!',
        'user_id': user_id
    })
"""
This module contains the views for the authentication.
"""
import json

from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse

from ..models.user import User
from ..lib.token import generate_token, token_required

@csrf_exempt
def create_token(request):
    """Login endpoint - creates a token for a user"""
    if request.method != 'POST':
        return JsonResponse({'error': 'Method not allowed'}, status=405)
    
    try:
        data = json.loads(request.body)
        email = data.get('email')
        password = data.get('password')

        if not email or not password:
            return JsonResponse({'error': 'Email and password are required'}, status=400)
        
        user = User.objects.filter(email=email).first()
        
        if not user or user.password != password:
            return JsonResponse({'error': 'Invalid credentials'}, status=401)
        
        token = generate_token(user.id)
        
        return JsonResponse({'token': token}, status=201)
        
    except (KeyError, json.JSONDecodeError) as e:
        return JsonResponse({'error': f'Invalid input. {e}'}, status=400)

# Example of how to use the token_required decorator - not critical for now
@csrf_exempt
@token_required # Adding this decorator to the endpoint will require the user to be authenticated to access the endpoint
def protected_endpoint(request):
    """
    Example protected endpoint that requires authentication
    This shows how the decorator works - user_id is available in request.user_id
    """
    # The decorator has already verified the token and added user_id to request
    user_id = request.user_id
    
    return JsonResponse({
        'message': 'You are authenticated!',
        'user_id': user_id
    })
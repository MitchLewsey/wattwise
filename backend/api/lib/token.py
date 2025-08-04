# lib/token.py
"""
This module contains functions to generate and verify JWT tokens for authentication.
"""

import os
from dotenv import load_dotenv
from functools import wraps
from django.http import JsonResponse

import jwt
from datetime import datetime, timedelta, timezone

load_dotenv()

SECRET_KEY = os.getenv('JWT_SECRET_KEY') or 'your-secret-key-here-change-in-production'

def generate_token(user_id):
    """Generate a JWT token for a given user_id"""
    now = datetime.now(timezone.utc)
    payload = {
        'user_id': user_id,
        'exp': now + timedelta(minutes=10),
        'iat': now,
    }
    token = jwt.encode(payload, SECRET_KEY, algorithm='HS256')
    return token

def verify_token(token):
    """Verify JWT token and return user_id if valid"""
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=['HS256'])
        
        user_id = payload.get('user_id')
        if not user_id:
            raise jwt.InvalidTokenError("No user_id claim in JWT token")
        
        return user_id
    except jwt.ExpiredSignatureError:
        return None
    except jwt.InvalidTokenError:
        return None


def token_required(view_func):
    """
    Django decorator to check if the user is authenticated using a JWT token
    Extracts token from Authorization header, verifies it, and adds user_id to request
    """
    @wraps(view_func)
    def wrapper(request, *args, **kwargs):
        # Get Authorization header
        auth_header = request.META.get('HTTP_AUTHORIZATION')
        
        if not auth_header:
            return JsonResponse({'message': 'auth error'}, status=401)
        
        # Extract token (remove "Bearer " prefix)
        if auth_header.startswith('Bearer '):
            token = auth_header[7:]  # Remove "Bearer " prefix
        else:
            return JsonResponse({'message': 'auth error'}, status=401)
        
        try:
            # Verify token and get user_id
            user_id = verify_token(token)

            if not user_id:
                return JsonResponse({'message': 'auth error'}, status=401)
            
            # Add user_id to request object (equivalent to req.user_id in Express)
            request.user_id = user_id
            
            # Call the original view function
            return view_func(request, *args, **kwargs)
            
        except Exception as e:
            return JsonResponse({'message': 'auth error'}, status=401)
    
    return wrapper

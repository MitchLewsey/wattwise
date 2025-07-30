# lib/token.py
import os
from dotenv import load_dotenv
from functools import wraps
from django.http import JsonResponse

import jwt
from datetime import datetime, timedelta

load_dotenv()

SECRET_KEY = os.getenv('JWT_SECRET_KEY') or 'your-secret-key-here-change-in-production'

def generate_token(user_id):
    print(f"🎫 [TOKEN] Generating token for user_id: {user_id}")
    payload = {
        'user_id': user_id,
        'exp': datetime.now() + timedelta(hours=1),
        'iat': datetime.now(),
    }
    token = jwt.encode(payload, SECRET_KEY, algorithm='HS256')
    print(f"✅ [TOKEN] Token generated successfully")
    return token

def verify_token(token):
    """Verify JWT token and return user_id if valid"""
    print(f"🔍 [TOKEN] Verifying token...")
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=['HS256'])
        user_id = payload.get('user_id')
        if not user_id:
            print(f"❌ [TOKEN] No user_id in token payload")
            raise jwt.InvalidTokenError("No user_id claim in JWT token")
        print(f"✅ [TOKEN] Token verified for user_id: {user_id}")
        return user_id
    except jwt.ExpiredSignatureError:
        print(f"❌ [TOKEN] Token expired")
        return None
    except jwt.InvalidTokenError as e:
        print(f"❌ [TOKEN] Invalid token: {e}")
        return None

def token_required(view_func):
    """
    Django decorator equivalent to Express tokenChecker middleware
    Extracts token from Authorization header, verifies it, and adds user_id to request
    """
    @wraps(view_func)
    def wrapper(request, *args, **kwargs):
        print(f"🔐 [DECORATOR] Checking authentication for {request.method} {request.path}")
        
        # Get Authorization header
        auth_header = request.META.get('HTTP_AUTHORIZATION')
        
        if not auth_header:
            print(f"❌ [DECORATOR] No Authorization header found")
            return JsonResponse({'message': 'auth error'}, status=401)
        
        print(f"🔑 [DECORATOR] Authorization header found: {auth_header[:20]}...")
        
        # Extract token (remove "Bearer " prefix)
        if auth_header.startswith('Bearer '):
            token = auth_header[7:]  # Remove "Bearer " prefix
        else:
            print(f"❌ [DECORATOR] Invalid Authorization header format")
            return JsonResponse({'message': 'auth error'}, status=401)
        
        try:
            # Verify token and get user_id
            user_id = verify_token(token)
            
            if not user_id:
                print(f"❌ [DECORATOR] Token verification failed")
                return JsonResponse({'message': 'auth error'}, status=401)
            
            # Add user_id to request object (equivalent to req.user_id in Express)
            request.user_id = user_id
            print(f"✅ [DECORATOR] Authentication successful, user_id: {user_id}")
            
            # Call the original view function
            return view_func(request, *args, **kwargs)
            
        except Exception as e:
            print(f"❌ [DECORATOR] Token verification error: {e}")
            return JsonResponse({'message': 'auth error'}, status=401)
    
    return wrapper

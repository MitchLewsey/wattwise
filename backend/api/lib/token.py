# lib/token.py

import jwt
from datetime import datetime, timedelta

SECRET_KEY = "your_secret_key"  # Ideally use Django settings

def generate_token(user_id):
    payload = {
        'user_id': user_id,
        'exp': datetime.now() + timedelta(hours=1),
        'iat': datetime.now(),
    }
    return jwt.encode(payload, SECRET_KEY, algorithm='HS256')

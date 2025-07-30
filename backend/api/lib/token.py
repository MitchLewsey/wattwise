# lib/token.py
import os
from dotenv import load_dotenv

import jwt
from datetime import datetime, timedelta

load_dotenv()

SECRET_KEY = os.getenv('JWT_SECRET_KEY')

def generate_token(user_id):
    payload = {
        'user_id': user_id,
        'exp': datetime.now() + timedelta(hours=1),
        'iat': datetime.now(),
    }
    return jwt.encode(payload, SECRET_KEY, algorithm='HS256')

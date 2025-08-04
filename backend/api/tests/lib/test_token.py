from api.lib.token import generate_token, verify_token
import time

def test_generate_token():
    token = generate_token(1)
    assert token is not None

def test_verify_token():
    token = generate_token(1)
    print(f"Token: {token}")
    user_id = verify_token(token)
    print(f"User ID: {user_id}")
    assert user_id is not None
    assert user_id == 1

def test_verify_token_invalid():
    token = generate_token(1)
    payload = verify_token(token + 'invalid')
    assert payload is None

def test_token_expiration():
    """Test token expiration behavior"""
    import jwt
    from datetime import datetime, timedelta, timezone
    from api.lib.token import SECRET_KEY
    
    # Test expired token
    now = datetime.now(timezone.utc)
    expired_payload = {
        'user_id': 1,
        'exp': now - timedelta(minutes=10),
        'iat': now - timedelta(minutes=20)
    }
    expired_token = jwt.encode(expired_payload, SECRET_KEY, algorithm='HS256')
    assert verify_token(expired_token) is None
    
    # Test valid token timing
    payload = {
        'user_id': 1,
        'exp': now + timedelta(minutes=10),
        'iat': now
    }
    token = jwt.encode(payload, SECRET_KEY, algorithm='HS256')
    decoded = jwt.decode(token, SECRET_KEY, algorithms=['HS256'])
    
    iat_time = datetime.fromtimestamp(decoded['iat'], tz=timezone.utc)
    exp_time = datetime.fromtimestamp(decoded['exp'], tz=timezone.utc)
    time_diff = exp_time - iat_time
    
    # Should be exactly 10 minutes (600 seconds)
    assert time_diff.total_seconds() == 600
    print(f"Token expires {time_diff.total_seconds()} seconds after iat")
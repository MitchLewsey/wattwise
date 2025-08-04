# Authentication

This app uses **JWT (JSON Web Tokens)** for authentication instead of sessions.

## How It Works

1. User logs in with email/password
2. Django validates credentials and returns a JWT token
3. Frontend stores the token in localStorage
4. Frontend includes token in all API requests
5. Django validates token for protected endpoints

## JWT Token Structure

A JWT token has three parts:
- **Header**: Token type and algorithm
- **Payload**: User data (user_id, expiration time)
- **Signature**: Verification signature

## Implementation

### Token Generation
```python
def generate_token(user_id):
    payload = {
        'user_id': user_id,
        'exp': datetime.now() + timedelta(minutes=10),  # 10 min expiry
        'iat': datetime.now(),
    }
    return jwt.encode(payload, SECRET_KEY, algorithm='HS256')
```

### Token Verification
```python
def verify_token(token):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=['HS256'])
        return payload.get('user_id')
    except:
        return None
```

### Protected Views
```python
@token_required
def posts(request):
    # Only authenticated users can access this
    user_id = request.user_id  # Added by decorator
    return JsonResponse({'posts': posts})
```

## Frontend Usage

```javascript
// Store token after login
localStorage.setItem("token", token);

// Include token in requests
fetch('/api/posts', {
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`
  }
})
```

## Security Notes

- Tokens expire after 10 minutes
- Store JWT secret key securely (use environment variables)
- Use HTTPS in production
- Tokens are stored in localStorage (consider httpOnly cookies for enhanced security)

# Backend Structure

The backend is a Django application that provides a REST API for the React frontend.

![Backend Structure](./diagrams/api_overview_django.png)

## Key Files

### `manage.py`
Django's command-line utility for:
- `python manage.py runserver` - Start development server
- `python manage.py migrate` - Apply database changes
- `python manage.py test` - Run tests (we will be using `pytest` instead though!)

### `backend/settings.py`
Project configuration including database settings, installed apps, and security settings.
This is where you'd add secret keys, and environment variables etc


### `api/urls.py`
This is where you define your url routes for each view.
API endpoint definitions:
```python
urlpatterns = [
    path('posts', posts),           # GET/POST /api/posts
    path('users', create_user),     # POST /api/users
    path('tokens', create_token),   # POST /api/tokens
]
```

### `backend/urls.py`
This is where you add in the group of url routes for the whole application!
Main URL routing - includes the API URLs:
```python
urlpatterns = [
    path('api/', include('api.urls')),
]
```

## Core Components

### Views (`api/views/`)
Handle HTTP requests and return JSON responses:

```python
@csrf_exempt
def create_token(request):
    if request.method != 'POST':
        return JsonResponse({'error': 'Method not allowed'}, status=405)
    
    # Handle login logic...
    return JsonResponse({'token': token}, status=201)
```

### Models (`api/models/`)
Define database structure:

```python
class User(models.Model):
    email = models.EmailField(max_length=50, unique=True)
    password = models.CharField(max_length=50)
```

### Tests (`api/tests/`)
Test your code with pytest:

```python
@pytest.mark.django_db
def test_user_creation():
    user = User.objects.create(email='test@example.com', password='password123')
    assert user.email == 'test@example.com'
```

### Utilities (`api/lib/`)
Shared functions like token generation:

```python
def generate_token(user_id):
    payload = {
        'user_id': user_id,
        'exp': datetime.now() + timedelta(minutes=10),
        'iat': datetime.now(),
    }
    return jwt.encode(payload, SECRET_KEY, algorithm='HS256')
```

## Key Concepts

### Database Operations
```python
# Create
user = User.objects.create(email='test@example.com', password='password123')

# Read
users = User.objects.all()
user = User.objects.filter(email='test@example.com').first()

# Update
user.password = 'newpassword'
user.save()

# Delete
user.delete()
```

### Protected Views
Use the `@token_required` decorator to require authentication:

```python
@token_required
def posts(request):
    # Only authenticated users can access this
    pass
```

### Migrations
Track database changes:
```bash
python manage.py makemigrations  # Create migration files
python manage.py migrate         # Apply migrations
```
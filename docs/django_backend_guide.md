

## Django Architecture Overview

### What is Django?
Django is a high-level Python web framework that follows the **Model-View-Template (MVT)** pattern. It's designed for rapid development with clean, pragmatic design.

### Project Structure
```
acebook_django/
├── backend/                 # Django backend
│   ├── api/                # Main Django app
│   │   ├── models/         # Database models
│   │   ├── views/          # Request handlers
│   │   ├── tests/          # Test files
│   │   └── lib/            # Utility functions
│   ├── backend/            # Django project settings
│   │   ├── settings.py     # Project configuration
│   │   └── urls.py         # Main URL routing
│   └── manage.py           # Django management script
└── requirements.txt        # Python dependencies
```

### Key Django Concepts

#### 1. **Models** (`api/models/`)
- Define your database structure
- Each model class = one database table
- Example: `User` model stores user data

```python
# api/models/user.py
class User(models.Model):
    email = models.EmailField(max_length=50, unique=True)
    password = models.CharField(max_length=50)
```

#### 2. **Views** (`api/views/`)
- Handle HTTP requests and return responses
- Process data from models
- Return JSON responses for API endpoints

```python
# api/views/authentication.py
def create_token(request):
    # Handle login requests
    # Return JWT token
```

#### 3. **URLs** (`api/urls.py`)
- Map URLs to view functions
- Define API endpoints

```python
urlpatterns = [
    path('tokens', create_token),    # POST /api/tokens
    path('posts', posts),           # GET/POST /api/posts
    path('users', create_user),     # POST /api/users
]
```

#### 4. **Migrations**
- Track database schema changes
- Apply model changes to database

```bash
python manage.py makemigrations  # Create migration files
python manage.py migrate         # Apply migrations to database
```

## 🔐 Authentication System

### JWT Tokens
- **JWT (JSON Web Tokens)** are used for authentication
- Tokens expire after 10 minutes
- Stored in browser localStorage

### Protected Endpoints
- Use `@token_required` decorator to protect routes
- Token must be sent in Authorization header: `Bearer <token>`

## 🧪 Testing

### Running Tests
```bash
# Run all tests
python -m pytest

# Run specific test file
python -m pytest api/tests/models/test_user.py

# Run with verbose output
python -m pytest -v
```

### Test Database
- Django automatically creates a test database when tests are run.
- Your real database is never touched during testing, no need for re-seeding!
- Each test runs in isolation

Read more about this at [The Testing Page](../backend/api/tests/TESTING.md)

### Test Types
- **Model Tests**: Test database operations
- **View Tests**: Test API endpoints
- **Token Tests**: Test JWT token
__Yet to be implemented...__
- **Unit Tests**: Test individual functions

## 📡 API Endpoints

### Authentication
- `POST /api/tokens` - Login (returns JWT token)
- `POST /api/users` - Create new user account

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create new post

### Protected Routes
- You will see route with the decorator `@token_required`
- All endpoints require valid JWT token in Authorization header

## 🔧 Development Workflow

### 1. **Making Changes**
1. Edit your code
2. Run tests: `python -m pytest` or just `pytest` from your venv
3. Test manually with the server running
4. Commit your changes

### 2. **Adding New Features**
1. **Models**: Define database structure in `api/models/`
2. **Migrations**: Run `python manage.py makemigrations`
3. **Views**: Create request handlers in `api/views/`
4. **URLs**: Add routes in `api/urls.py`
5. **Tests**: Write tests in `api/tests/`

### 3. **Database Changes**
```bash
# After changing models
python manage.py makemigrations
python manage.py migrate
```

## 🐛 Common Issues

### Database Connection
- **Error**: `connection to server failed`
- **Solution**: Check PostgreSQL is running and credentials are correct

### Import Errors
- **Error**: `ModuleNotFoundError`
- **Solution**: Make sure virtual environment is activated

### Migration Errors
- **Error**: `table already exists`
- **Solution**: Delete database and recreate: `dropdb acebook_django && createdb acebook_django`

## Learning Resources

- [Django Documentation](https://docs.djangoproject.com/)
- [Django REST Framework](https://www.django-rest-framework.org/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)



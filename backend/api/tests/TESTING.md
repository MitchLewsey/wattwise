# Testing in Django

## Test Database Management

Django **automatically handles test databases** - you don't need to worry about creating or managing them!

### What Django Does Automatically:

1. **Creates a test database** when you run tests
2. **Runs all migrations** on the test database
3. **Provides a clean database** for each test
4. **Destroys the test database** when tests complete

### Your Production/Development Database is Safe

- Your **real database is never touched** during testing
- Django creates a **separate, temporary test database**
- Each test runs in **isolation** with a clean database

## How to Use Test Databases

### With pytest-django:
```python
import pytest
from api.models.user import User

@pytest.mark.django_db
def test_user_creation():
    # Django automatically provides a clean test database
    user = User.objects.create(email='test@example.com', password='password123')
    assert user.email == 'test@example.com'
```

### With Django TestCase:
```python
from django.test import TestCase
from api.models.user import User

class UserTestCase(TestCase):
    def test_user_creation(self):
        # Django automatically provides a clean test database
        user = User.objects.create(email='test@example.com', password='password123')
        self.assertEqual(user.email, 'test@example.com')
```

## Test Isolation

- **Each test is isolated** - no test affects another test
- **Each test starts with a clean database**
- **Changes are rolled back** after each test
- **No manual cleanup required**

## Running Tests

```bash
# Run all tests
python -m pytest

# Run specific test file
python -m pytest api/tests/models/test_user.py

# Run with verbose output
python -m pytest -v
```

## Benefits

✅ **Safe testing** - Never affects production/development data  
✅ **Fast tests** - Clean database for each test  
✅ **Isolated tests** - No test interference  
✅ **Automatic cleanup** - No manual database management needed  

## Key Points

- **Don't worry about test databases** - Django handles everything
- **Use `@pytest.mark.django_db`** for pytest tests that need database access
- **Use Django TestCase** for traditional Django tests
- **Your real database is always safe** 
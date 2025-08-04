# Python Modules and Imports

Python modules help organize code by grouping related functions, classes, and variables together.

## Basic Imports

### Import Entire Module
```python
import json
import os
from datetime import datetime, timedelta
```

### Import Specific Items
```python
from django.http import JsonResponse
from api.models.user import User
from api.lib.token import generate_token, verify_token
```

### Import with Alias
```python
import django.http as http
from api.models import user as user_model
```

## Django App Structure

```
api/
├── __init__.py         # Makes api a Python package
├── models/
│   ├── __init__.py
│   ├── user.py         # User model
│   └── post.py         # Post model
├── views/
│   ├── __init__.py
│   ├── authentication.py
│   └── posts.py
└── lib/
    ├── __init__.py
    └── token.py
```

## Common Import Patterns

### Django Components
```python
# HTTP responses
from django.http import JsonResponse, HttpResponse

# Database models
from django.db import models

# Testing
from django.test import TestCase, Client
```

### Your App Models
```python
# Absolute imports (recommended)
from api.models.user import User
from api.models.post import Post
```

### Your App Views
```python
# In api/urls.py
from .views.posts import posts
from .views.users import create_user
```

## Best Practices

1. **Use absolute imports** when possible
2. **Import at the top** of files
3. **Group imports**: standard library → third-party → local
4. **Avoid circular imports**

## Common Issues

- **ImportError**: Make sure you're in the correct directory
- **ModuleNotFoundError**: Check your virtual environment is activated
- **Circular imports**: Restructure your code or move imports inside functions

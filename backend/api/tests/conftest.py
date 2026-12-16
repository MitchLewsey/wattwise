import os
import django

# Configure Django settings for pytest
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup() 
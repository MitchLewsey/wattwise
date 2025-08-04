"""
This module contains the views for the users.
"""

import json

from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.forms.models import model_to_dict

from ..models.user import User

@csrf_exempt
def create_user(request):
    """
    This view creates a new user in the database.
    """
    if request.method != 'POST':
        return JsonResponse({'error': 'Method not allowed'}, status=405)
    
    data = json.loads(request.body)
    try:
        user = User.objects.create(
            email=data['email'],
            password=data['password']
        )
        return JsonResponse({'user': model_to_dict(user)}, status=201)
    except KeyError as e:
        return JsonResponse({'error': "Email and password are required"}, status=400)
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

def get_user_by_id(request, user_id):
    """
    This view GETs information about a specific user from the database.
    """
    if request.method != 'GET':
        return JsonResponse({'error': 'Method not allowed'}, status=405)
    try:
        user = User.objects.get(id = user_id)
        return JsonResponse({"id": user_id,
                            "email": user.email}, status = 200)
    except User.DoesNotExist:
        return JsonResponse({'error': 'User not found'}, status=404)
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=400)

def get_user_by_email(request, user_email):
    """
    This view GETs information about a specific user from the database by email lookup.
    """
    if request.method != 'GET':
        return JsonResponse({'error': 'Method not allowed'}, status=405)
    
    try:
        user = User.objects.get(email = user_email)
        return JsonResponse({"id": user.id,
                            "email": user_email}, status=200)
    except User.DoesNotExist:
            return JsonResponse({'error': 'User not found'}, status=404)
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=400)
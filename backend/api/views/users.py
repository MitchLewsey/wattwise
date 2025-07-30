from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.forms.models import model_to_dict
import json

from ..models.user import User

@csrf_exempt
def create_user(request):
    if request.method != 'POST':
        return JsonResponse({'error': 'Method not allowed'}, status=405)
    
    data = json.loads(request.body)
    try:
        user = User.objects.create(
            email=data['email'],
            password=data['password']
        )
        print("User created successfully. ID: ", user.id)
        return JsonResponse({'user': model_to_dict(user)})
    except Exception as e:
        print("Error creating user: ", e)
        return JsonResponse({'error': str(e)}, status=500)
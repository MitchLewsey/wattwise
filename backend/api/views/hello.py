
from django.forms.models import model_to_dict
from django.http import JsonResponse
from ..models.post import Post

# Create your views here.

def hello_view(req):
    return JsonResponse({'message': 'Hello World'})





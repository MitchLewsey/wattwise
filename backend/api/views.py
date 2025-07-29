from django.shortcuts import render
from django.http import JsonResponse

# Create your views here.

def hello_view(req):
    return JsonResponse({'message': 'Hello World'})
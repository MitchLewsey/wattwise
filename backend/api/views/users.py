"""
This module contains the views for the users.
"""

import json

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

from ..forms import SignUpForm
from ..models.user import User


@csrf_exempt
def create_user(request):
    """
    This view creates a new user in the database.
    """
    if request.method != "POST":
        return JsonResponse({"error": "Method not allowed"}, status=405)

    try:
        data = json.loads(request.body)
    except json.JSONDecodeError:
        return JsonResponse(
            {"errors": {"body": ["Request body must be valid JSON"]}}, status=400
        )

    form = SignUpForm(data)

    if not form.is_valid():
        return JsonResponse(
            # For every error field, provides a list of the different errors
            {
                "errors": {
                    field: list(messages) for field, messages in form.errors.items()
                }
            },
            status=400,
        )

    user = User.objects.create_user(
        email=form.cleaned_data["email"],
        password=form.cleaned_data["password"],
        first_name=form.cleaned_data["first_name"],
        last_name=form.cleaned_data["last_name"],
        default_postcode=form.cleaned_data["postcode"],
    )

    return JsonResponse({"id": user.id, "email": user.email}, status=201)


def get_user_by_id(request, user_id):
    """
    This view GETs information about a specific user from the database.
    """
    if request.method != "GET":
        return JsonResponse({"error": "Method not allowed"}, status=405)
    try:
        user = User.objects.get(id=user_id)
        return JsonResponse({"id": user_id, "email": user.email}, status=200)
    except User.DoesNotExist:
        return JsonResponse({"error": "User not found"}, status=404)
    except TypeError as e:
        return JsonResponse({"error": str(e)}, status=400)


def get_user_by_email(request, user_email):
    """
    This view GETs information about a specific user from the database by email lookup.
    """
    if request.method != "GET":
        return JsonResponse({"error": "Method not allowed"}, status=405)

    try:
        user = User.objects.get(email=user_email)
        return JsonResponse({"id": user.id, "email": user_email}, status=200)
    except User.DoesNotExist:
        return JsonResponse({"error": "User not found"}, status=404)
    except TypeError as e:
        return JsonResponse({"error": str(e)}, status=400)

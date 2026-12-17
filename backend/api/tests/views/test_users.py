import pytest
from django.test import Client

from api.models.user import User


@pytest.mark.django_db
def test_create_user():
    client = Client()
    payload = {
        "email": "test@test.com",
        "password": "strongtestpassword1!",
        "first_name": "Test",
        "last_name": "Lastest",
        "postcode": "SE22 2BB",
    }

    response = client.post(
        "/api/users",
        payload,
        content_type="application/json",
    )
    assert response.status_code == 201

    assert set(response.json()) == {"id", "email"}

    created_user = User.objects.get(email="test@test.com")
    assert created_user.id == response.json()["id"]
    # Checks the password hashing
    assert created_user.password != payload["password"]
    assert created_user.check_password(payload["password"])


@pytest.mark.django_db
def test_create_user_missing_fields():
    client = Client()
    response = client.post(
        "/api/users", {"email": "test@test.com"}, content_type="application/json"
    )
    assert response.status_code == 400
    assert set(response.json()["errors"]) == {
        "password",
        "first_name",
        "last_name",
        "postcode",
    }

    # Verify user was not created in the test database
    with pytest.raises(User.DoesNotExist):
        User.objects.get(email="test@test.com")


def test_create_user_malformed_json():
    client = Client()
    response = client.post("/api/users", "not json", content_type="application/json")

    assert response.status_code == 400
    assert response.json() == {"errors": {"body": ["Request body must be valid JSON"]}}

def test_create_user_wrong_method():
    client = Client()

    response = client.get("/api/users")

    assert response.status_code == 405
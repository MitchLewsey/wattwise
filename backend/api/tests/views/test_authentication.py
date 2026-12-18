import pytest
from django.test import Client

from api.models.user import User


@pytest.mark.django_db
def test_create_token_success():
    """Test successful token creation"""
    # Create a test user to add to the test database
    User.objects.create(email="test@example.com", password="password123")

    # Create test client
    client = Client()

    # Make POST request to the view
    response = client.post(
        "/api/tokens",
        {"email": "test@example.com", "password": "password123"},
        content_type="application/json",
    )

    # Check response
    assert response.status_code == 201
    assert "token" in response.json()


@pytest.mark.django_db
def test_create_token_invalid_credentials():
    """Test token creation with invalid credentials"""
    # Create a test user
    User.objects.create(email="test@example.com", password="password123")

    client = Client()

    # Test wrong password
    response = client.post(
        "/api/tokens",
        {"email": "test@example.com", "password": "wrongpassword"},
        content_type="application/json",
    )

    assert response.status_code == 401
    assert "error" in response.json()


@pytest.mark.django_db
def test_create_token_missing_fields():
    """Test token creation with missing fields"""
    client = Client()

    # Test missing password
    response = client.post(
        "/api/tokens", {"email": "test@example.com"}, content_type="application/json"
    )

    assert response.status_code == 400

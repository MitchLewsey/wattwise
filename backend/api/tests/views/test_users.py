from api.views.users import create_user
import pytest
from django.test import Client
from api.models.user import User

@pytest.mark.django_db
def test_create_user():
    client = Client()
    response = client.post('/api/users', {
        'email': 'test@test.com',
        'password': 'test'
    }, content_type='application/json')
    assert response.status_code == 201

    # Jsonify the response and verify the user data
    json_response = response.json()
    assert json_response['user']['email'] == 'test@test.com'
    assert json_response['user']['password'] == 'test'
    assert json_response['user']['id'] is not None

    # Verify user was actually created in the test database
    created_user = User.objects.get(email='test@test.com')
    assert created_user is not None
    assert created_user.email == 'test@test.com'
    assert created_user.password == 'test'

@pytest.mark.django_db
def test_create_user_missing_fields():
    client = Client()
    response = client.post('/api/users', {
        'email': 'test@test.com'
    }, content_type='application/json')
    assert response.status_code == 400
    assert response.json()['error'] == 'Email and password are required'

    # Verify user was not created in the test database
    with pytest.raises(User.DoesNotExist):
        User.objects.get(email='test@test.com')
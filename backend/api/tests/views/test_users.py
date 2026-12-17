from api.views.users import create_user, get_user_by_email, get_user_by_id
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

@pytest.mark.django_db
def test_get_user_by_id():
    client = Client()
    user = User.objects.create(email='test@test.com', password='secretpassword')
    response = client.get(f'/api/users/{user.id}')
    assert response.status_code == 200
    data = response.json()
    assert data['id'] == user.id
    assert data['email'] == 'test@test.com'

def test_get_user_by_id_with_string():
    client = Client()
    response = client.get('/api/users/not-an-id')

    assert response.status_code == 404

@pytest.mark.django_db
def test_get_user_by_id_fails_with_no_matching_users():
    client = Client()
    response = client.get('/api/users/11111')
    assert response.status_code == 404
    assert response.json()['error'] == 'User not found'

def test_get_user_by_email():
    client = Client()
    user = User.objects.create(email='test@test.com', password='secretpassword')
    response = client.get(f'/api/users/email/{user.email}')
    assert response.status_code == 200
    data = response.json()
    assert data['id'] == user.id
    assert data['email'] == 'test@test.com'

@pytest.mark.django_db
def test_get_user_by_email_fails_with_no_matching_email():
    client = Client()
    response = client.get('/api/users/email/DOESNTEXIST')
    assert response.status_code == 404
    assert response.json()['error'] == 'User not found'
    
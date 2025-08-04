import pytest
from api.models.user import User

@pytest.mark.django_db
def test_user_model():
    user = User.objects.create(email='test@test.com', password='test')
    assert user.email == 'test@test.com'
    assert user.password == 'test'
    assert user.id is not None

@pytest.mark.django_db
def test_user_model_str():
    user = User.objects.create(email='test@test.com', password='test')
    assert str(user) == 'test@test.com'

@pytest.mark.django_db
def test_user_model_email_uniqueness():
    User.objects.create(email='test@test.com', password='test')
    with pytest.raises(Exception):
        User.objects.create(email='test@test.com', password='test')

@pytest.mark.django_db
def test_user_model_required_fields():
    """Test that required fields are enforced"""
    
    # Test creating user without email (should fail)
    with pytest.raises(Exception):
        User.objects.create(email=None)
        User.objects.create(password='test')
    
    # Test creating user without password (should fail)
    with pytest.raises(Exception):
        User.objects.create(email='test@test.com')
        User.objects.create(password=None)
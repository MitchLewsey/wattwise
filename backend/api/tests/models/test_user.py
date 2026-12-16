import pytest
from api.models.user import User
from django.contrib.auth import authenticate, get_user_model
from django.db import IntegrityError


@pytest.mark.django_db
def test_user_model():
    user = User.objects.create(email="test@test.com", password="test")
    assert user.email == "test@test.com"
    assert user.password == "test"
    assert user.id is not None


@pytest.mark.django_db
def test_user_model_str():
    user = User.objects.create(email="test@test.com", password="test")
    assert str(user) == "test@test.com"


@pytest.mark.django_db
def test_user_model_email_uniqueness():
    User.objects.create(email="test@test.com", password="test")
    # Use IntegrityError as it checks specifically that the database throw the error. Exception is broader so other errors would have caused a false positive.
    with pytest.raises(IntegrityError):
        User.objects.create(email="test@test.com", password="test")


@pytest.mark.django_db
def test_user_model_required_email_field():
    with pytest.raises(IntegrityError):
        User.objects.create(email=None, password="test")


@pytest.mark.django_db
def test_user_model_required_password_field():
    with pytest.raises(IntegrityError):
        User.objects.create(email="test@test.com", password=None)


@pytest.mark.django_db
def test_create_user_hashes_password():
    email = "test@test.com"
    raw_password = "Testpassword"

    user = get_user_model().objects.create_user(
        email=email,
        password=raw_password,
        first_name="A",
        last_name="B",
        default_postcode="SE22 2BB",
    )

    assert user.password != raw_password
    assert user.check_password(raw_password) is True


@pytest.mark.django_db
def test_create_user_without_email_raises_value_error():
    with pytest.raises(ValueError):
        User.objects.create_user(
            email="",
            password="test",
            first_name="A",
            last_name="B",
            default_postcode="SE22 2BB",
        )


@pytest.mark.django_db
@pytest.mark.parametrize("field", ["first_name", "last_name", "default_postcode"])
def test_create_user_without_required_field_raises_value_error(field):
    data = {
        "email": "test@test.com",
        "password": "Testpassword",
        "first_name": "A",
        "last_name": "B",
        "default_postcode": "SE22 2BB",
    }
    data[field] = ""

    with pytest.raises(ValueError):
        User.objects.create_user(**data)


@pytest.mark.django_db
def test_create_user_with_default_postcode():
    user = User.objects.create_user(
        email="test@test.com",
        password="test",
        first_name="Test",
        last_name="Test2",
        default_postcode="SE22 2BB",
    )

    assert user.default_postcode == "SE22 2BB"


@pytest.mark.django_db
def test_create_superuser_sets_flags():
    super_user = User.objects.create_superuser(
        email="test@test.com",
        password="test",
        first_name="Test",
        last_name="Test2",
        default_postcode="SE22 2BB",
    )

    assert super_user.is_staff is True
    assert super_user.is_superuser is True


@pytest.mark.django_db
@pytest.mark.parametrize("field", ["is_staff", "is_superuser"])
# What we set it to. False is the obvious bad value. "no" is a non-empty
# string, so Python treats it as truthy, and `not "no"` would let it through
@pytest.mark.parametrize("value", [False, "no"])
def test_create_superuser_with_non_true_flag_raises_value_error(field, value):
    data = {
        "email": "test@test.com",
        "password": "Testpassword",
        "first_name": "A",
        "last_name": "B",
        "default_postcode": "SE22 2BB",
    }

    # pytest fills in field and value, e.g. data["is_staff"] = "no"
    data[field] = value

    with pytest.raises(ValueError):
        User.objects.create_superuser(**data)


@pytest.mark.django_db
def test_authenticate_with_valid_credentials_returns_user():
    user = User.objects.create_user(
        email="test@test.com",
        password="test",
        first_name="Test",
        last_name="Test2",
        default_postcode="SE22 2BB",
    )

    result = authenticate(email="test@test.com", password="test")

    assert result == user


@pytest.mark.django_db
def test_authenticate_with_wrong_password_returns_none():
    User.objects.create_user(
        email="test@test.com",
        password="test",
        first_name="Test",
        last_name="Test2",
        default_postcode="SE22 2BB",
    )

    result = authenticate(email="test@test.com", password="wrong")

    assert result is None

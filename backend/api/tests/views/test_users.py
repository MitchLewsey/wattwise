import pytest
from django.test import Client

from api.models.user import User


@pytest.fixture(name="payload")
def payload_fixture():
    return {
        "email": "test@test.com",
        "password": "strongtestpassword1!",
        "first_name": "Test",
        "last_name": "Lastest",
        "postcode": "SE22 2BB",
    }


@pytest.mark.django_db
def test_create_user(payload):
    client = Client()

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


@pytest.mark.django_db
def test_create_user_invalid_email(payload):
    client = Client()

    bad_payload = {**payload, "email": "not-an-email"}

    response = client.post("/api/users", bad_payload, content_type="application/json")

    assert response.status_code == 400
    assert response.json() == {"errors": {"email": ["Enter a valid email address."]}}
    # Check that a user wasn't created in the DB
    assert User.objects.count() == 0


@pytest.mark.django_db
def test_create_user_prevents_duplicates(payload):
    client = Client()

    client.post("/api/users", payload, content_type="application/json")
    response = client.post("/api/users", payload, content_type="application/json")

    assert response.status_code == 400
    assert "email" in response.json()["errors"]
    assert User.objects.count() == 1


@pytest.mark.django_db
def test_create_user_email_is_case_insensitive(payload):
    client = Client()

    response = client.post(
        "/api/users",
        {**payload, "email": "Test@Test.com"},
        content_type="application/json",
    )
    assert response.status_code == 201
    assert response.json()["email"] == "test@test.com"

    response = client.post(
        "/api/users",
        {**payload, "email": "TEST@test.com"},
        content_type="application/json",
    )
    assert response.status_code == 400
    assert "email" in response.json()["errors"]
    assert User.objects.count() == 1


@pytest.mark.django_db
def test_create_user_weak_password(payload):
    client = Client()

    response = client.post(
        "/api/users",
        {**payload, "password": "12345678"},
        content_type="application/json",
    )

    assert response.status_code == 400
    assert len(response.json()["errors"]["password"]) > 1
    assert User.objects.count() == 0


@pytest.mark.django_db
def test_create_user_password_similar_to_email(payload):
    client = Client()

    response = client.post(
        "/api/users",
        {**payload, "email": "andyprice@test.com", "password": "andyprice1"},
        content_type="application/json",
    )

    assert response.status_code == 400
    assert "password" in response.json()["errors"]


@pytest.mark.parametrize("postcode", ["12345", "ABC", "SE22", "hello world"])
@pytest.mark.django_db
def test_create_user_invalid_postcode(payload, postcode):
    client = Client()

    response = client.post(
        "/api/users",
        {**payload, "postcode": postcode},
        content_type="application/json",
    )

    assert response.status_code == 400
    assert "postcode" in response.json()["errors"]
    assert User.objects.count() == 0


@pytest.mark.parametrize(
    "postcode", ["SE22 2BB", "M1 1AE", "EC1A 1BB", "W1A 0AX", "se22 2bb"]
)
@pytest.mark.django_db
def test_create_user_valid_postcode(payload, postcode):
    client = Client()

    response = client.post(
        "/api/users",
        {
            **payload,
            "postcode": postcode,
            "email": postcode.replace(" ", "").lower() + "@test.com",
        },
        content_type="application/json",
    )

    assert response.status_code == 201


@pytest.mark.parametrize("field", ["first_name", "last_name"])
@pytest.mark.django_db
def test_create_user_name_too_long(payload, field):
    client = Client()

    response = client.post(
        "/api/users",
        {
            **payload,
            field: "a" * 151,
        },
        content_type="application/json",
    )

    assert response.status_code == 400
    assert field in response.json()["errors"]


@pytest.mark.django_db
def test_get_user_by_id():
    client = Client()
    user = User.objects.create(email="test@test.com", password="secretpassword")
    response = client.get(f"/api/users/{user.id}")
    assert response.status_code == 200
    data = response.json()
    assert data["id"] == user.id
    assert data["email"] == "test@test.com"


def test_get_user_by_id_with_string():
    client = Client()
    response = client.get("/api/users/not-an-id")

    assert response.status_code == 404


@pytest.mark.django_db
def test_get_user_by_id_fails_with_no_matching_users():
    client = Client()
    response = client.get("/api/users/11111")
    assert response.status_code == 404
    assert response.json()["error"] == "User not found"

@pytest.mark.django_db
def test_get_user_by_email():
    client = Client()
    user = User.objects.create(email="test@test.com", password="secretpassword")
    response = client.get(f"/api/users/email/{user.email}")
    assert response.status_code == 200
    data = response.json()
    assert data["id"] == user.id
    assert data["email"] == "test@test.com"


@pytest.mark.django_db
def test_get_user_by_email_fails_with_no_matching_email():
    client = Client()
    response = client.get("/api/users/email/DOESNTEXIST")
    assert response.status_code == 404
    assert response.json()["error"] == "User not found"

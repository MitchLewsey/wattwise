from datetime import datetime, timezone

import pytest
from django.db import IntegrityError

from api.models.task import Task
from api.models.user import User

# Times reused across tests. Plain datetimes, so no database is needed here.
START_TIME = datetime(2026, 12, 20, 9, 0, tzinfo=timezone.utc)
END_TIME = datetime(2026, 12, 20, 9, 2, tzinfo=timezone.utc)


# Fixtures: pytest runs each one fresh for every test that names it as an argument,
# inside that test's database transaction, so tests never share or leak data.
# Tests refer to them by the name="..." value. The functions are called fixture_*
# so pylint doesn't flag test arguments for shadowing them.

@pytest.fixture(name="user_1")
def fixture_user_1():
    return User.objects.create_user(
        email="test@example.com",
        password="password",
        first_name="A",
        last_name="B",
        default_postcode="SE22 2BB",
    )


@pytest.fixture(name="user_2")
def fixture_user_2():
    return User.objects.create_user(
        email="other@test.com",
        password="password",
        first_name="C",
        last_name="D",
        default_postcode="SE22 2BB",
    )


@pytest.fixture(name="task_1")
def fixture_task_1(user_1):
    return Task.objects.create(
        title="Eco whites washing machine",
        start_time=START_TIME,
        end_time=END_TIME,
        location="Home",
        user=user_1,
    )


@pytest.fixture(name="task_2")
def fixture_task_2(user_2):
    return Task.objects.create(
        title="Dishwasher",
        start_time=datetime(2026, 12, 20, 9, 1, tzinfo=timezone.utc),
        end_time=datetime(2026, 12, 20, 9, 3, tzinfo=timezone.utc),
        location="Home",
        user=user_2,
    )


@pytest.mark.django_db
def test_task_model(task_1, user_1):
    assert task_1.title == "Eco whites washing machine"
    assert task_1.start_time == START_TIME
    assert task_1.end_time == END_TIME
    assert task_1.location == "Home"
    assert task_1.user == user_1
    assert task_1.id is not None


@pytest.mark.django_db
def test_task_model_str(task_1):
    assert str(task_1) == "Eco whites washing machine (20 Dec 09:00) at Home"


@pytest.mark.django_db
def test_task_model_required_title_field(user_1):
    with pytest.raises(IntegrityError):
        Task.objects.create(
            title=None,
            start_time=START_TIME,
            end_time=END_TIME,
            location="Home",
            user=user_1,
        )


@pytest.mark.django_db
def test_task_model_required_start_time_field(user_1):
    with pytest.raises(IntegrityError):
        Task.objects.create(
            title="Eco whites washing machine",
            start_time=None,
            end_time=END_TIME,
            location="Mum's",
            user=user_1,
        )


@pytest.mark.django_db
def test_task_model_required_end_time_field(user_1):
    with pytest.raises(IntegrityError):
        Task.objects.create(
            title="Eco whites washing machine",
            start_time=START_TIME,
            end_time=None,
            location="Mum's",
            user=user_1,
        )


@pytest.mark.django_db
def test_task_model_required_location_field(user_1):
    with pytest.raises(IntegrityError):
        Task.objects.create(
            title="Eco whites washing machine",
            start_time=START_TIME,
            end_time=END_TIME,
            location=None,
            user=user_1,
        )


@pytest.mark.django_db
def test_task_model_required_user_field():
    with pytest.raises(IntegrityError):
        Task.objects.create(
            title="Eco whites washing machine",
            start_time=START_TIME,
            end_time=END_TIME,
            location="Home",
            user=None,
        )


@pytest.mark.django_db
def test_task_model_user_foreign_key(task_1, user_1):
    assert task_1.user_id == user_1.id
    assert task_1.user.email == "test@example.com"


@pytest.mark.django_db
@pytest.mark.usefixtures("task_2")  # creates user_2's task, which must NOT appear below
def test_task_model_user_tasks_all_returns_only_that_users_tasks(user_1, task_1):
    assert list(user_1.tasks.all()) == [task_1]

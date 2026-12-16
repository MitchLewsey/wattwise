"""
This module contains the User model for the database.
"""

from django.contrib.auth.models import AbstractUser, BaseUserManager
from django.db import models


class UserManager(BaseUserManager):
    def create_user(self, email, password, **extra_fields):
        if not email:
            raise ValueError("User must have an email")

        required_fields = ("first_name", "last_name", "default_postcode")

        for field in required_fields:
            if not extra_fields.get(field):
                raise ValueError(f"User must have {field}")

        user = self.model(email=self.normalize_email(email), **extra_fields)

        # Hashes password for us
        user.set_password(password)
        user.save()

        return user

    def create_superuser(self, email, password, **extra_fields):
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)

        true_flags = ("is_staff", "is_superuser")

        for flag in true_flags:
            if extra_fields.get(flag) is not True:
                raise ValueError(f"{flag} must be True")

        return self.create_user(email=email, password=password, **extra_fields)


class User(AbstractUser):
    """
    This model represents a user in the database.
    """

    username = None
    first_name = models.CharField("first name", max_length=150)
    last_name = models.CharField("last name", max_length=150)
    email = models.EmailField(unique=True)
    default_postcode = models.CharField("default postcode", max_length=10)

    objects = UserManager()

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = ["first_name", "last_name", "default_postcode"]

    def __str__(self):
        return self.email

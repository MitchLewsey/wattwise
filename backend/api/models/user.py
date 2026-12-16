"""
This module contains the User model for the database.
"""

from django.contrib.auth.models import AbstractUser, BaseUserManager
from django.db import models


class UserManager(BaseUserManager):
    def create_user(self, email, password, **extra_fields):
        if not email:
            raise ValueError("User must have an email")

        if not extra_fields.get("first_name") or not extra_fields.get("last_name"):
            raise ValueError("User must have a first and last name")

        user = self.model(email=self.normalize_email(email), **extra_fields)

        # Hashes password for us
        user.set_password(password)
        user.save()

        return user


class User(AbstractUser):
    """
    This model represents a user in the database.
    """

    username = None
    first_name = models.CharField("first name", max_length=150)
    last_name = models.CharField("last name", max_length=150)
    email = models.EmailField(unique=True)

    objects = UserManager()

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = ["first_name", "last_name"]

    def __str__(self):
        return self.email

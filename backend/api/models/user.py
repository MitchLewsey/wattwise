"""
This module contains the User model for the database.
"""

from django.db import models


class User(models.Model):
    """
    This model represents a user in the database.
    """

    email = models.EmailField(max_length=50, unique=True, null=False, blank=False)
    password = models.CharField(max_length=50, null=False, blank=False)

    def __str__(self):
        return self.email

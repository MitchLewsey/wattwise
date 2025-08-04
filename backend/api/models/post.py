"""
This module contains the Post model for the database.
"""
from django.db import models

class Post(models.Model):
    """
    This model represents a post in the database.
    """
    title = models.CharField(max_length=100, null=False, blank=False)
    message = models.TextField()
    published_date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
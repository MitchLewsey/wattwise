"""
This module contains the Task model for the database.
"""

from django.db import models
from .user import User


class Task(models.Model):
    """A task a user wants to schedule, e.g. 'Run the washing machine'."""

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="tasks")
    title = models.CharField(max_length=50)
    start_time = models.DateTimeField(blank=False)
    end_time = models.DateTimeField(blank=False)
    location = models.CharField(max_length=50)

    def __str__(self):
        return f"{self.title} ({self.start_time:%d %b %H:%M}) at {self.location}"

    def to_dict(self):
        """
        Turn the task into a plain dict that JsonResponse can send.
        Used as there are field we don't need for the FE (e.g. user)
        """
        return {
            "id": self.id,
            "title": self.title,
            "start_time": self.start_time.isoformat(),
            "end_time": self.end_time.isoformat(),
            "location": self.location,
        }

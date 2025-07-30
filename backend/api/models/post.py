from django.db import models

class Post(models.Model):
    title = models.CharField(max_length=100)
    message = models.TextField()  # Changed from 'content' to 'message' to match React
    published_date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
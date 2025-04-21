from django.db import models
from django.contrib.auth.models import User
from django.utils import timezone
from datetime import timedelta


class Event(models.Model):
    TASK_TYPE_CHOICES = [
        ("task", "Task"),
        ("summary", "Summary task"),
        ("milestone", "Milestone"),
        ("urgent", "Urgent"),
        ("narrow", "Narrow"),
        ("progress", "Progress"),
        ("round", "Rounded"),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    text = models.CharField(max_length=255)
    details = models.TextField(blank=True)
    type = models.CharField(max_length=32, choices=TASK_TYPE_CHOICES, default="task")
    start = models.DateTimeField(default=timezone.now)
    end = models.DateTimeField(null=True, blank=True)
    progress = models.PositiveIntegerField(default=0)

    def save(self, *args, **kwargs):
        if not self.end and self.start:
            self.end = self.start + timedelta(hours=1)
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.text} ({self.user.username})"


class EventLink(models.Model):
    source = models.ForeignKey(
        Event, on_delete=models.CASCADE, related_name="outgoing_links"
    )
    target = models.ForeignKey(
        Event, on_delete=models.CASCADE, related_name="incoming_links"
    )
    type = models.CharField(max_length=20, default="0")

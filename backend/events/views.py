from rest_framework import viewsets
from .models import Event, EventLink
from .serializers import EventLinkSerializer, EventSerializer
from rest_framework.permissions import IsAuthenticated
from django.contrib.auth.models import User
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny
from django.views.decorators.csrf import csrf_exempt
from django.utils import timezone
from datetime import timedelta
import random


class EventViewSet(viewsets.ModelViewSet):
    serializer_class = EventSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Event.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    def perform_update(self, serializer):
        serializer.save(user=self.request.user)

    def perform_destroy(self, instance):
        if instance.user == self.request.user:
            instance.delete()
        else:
            return Response(
                {"error": "Unauthorized deletion"}, status=status.HTTP_403_FORBIDDEN
            )

    def list(self, request, *args, **kwargs):
        queryset = self.get_queryset()
        serializer = self.get_serializer(queryset, many=True)
        return Response({"tasks": serializer.data})


class EventLinkViewSet(viewsets.ModelViewSet):
    serializer_class = EventLinkSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return EventLink.objects.filter(source__user=self.request.user)


@csrf_exempt
@api_view(["POST"])
@permission_classes([AllowAny])
def register(request):
    username = request.data.get("username")
    password = request.data.get("password")

    if not username or not password:
        return Response({"error": "Username and password required"}, status=400)

    if User.objects.filter(username=username).exists():
        return Response({"error": "Username already exists"}, status=400)

    user = User.objects.create_user(username=username, password=password)

    task_types = [
        "task",
        "summary",
        "milestone",
        "urgent",
        "narrow",
        "progress",
        "round",
    ]
    details = [
        "Initial planning session.",
        "Coordinate with team leads.",
        "Set up environment.",
        "Finalize milestones.",
        "Urgent requirement gathering.",
        "Feedback meeting with stakeholders.",
    ]

    now = timezone.now()
    for i in range(4):
        start = now + timedelta(days=i)
        end = start + timedelta(hours=random.randint(2, 6))
        Event.objects.create(
            text=f"Event {i + 1}",
            type=random.choice(task_types),
            start=start,
            end=end,
            user=user,
            progress=random.randint(0, 100),
            details=random.choice(details),
        )

    return Response({"message": "User created with 4 sample events"}, status=201)

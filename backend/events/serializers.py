from rest_framework import serializers
from .models import Event, EventLink


class EventSerializer(serializers.ModelSerializer):
    start = serializers.DateTimeField()
    end = serializers.DateTimeField()

    class Meta:
        model = Event
        fields = ["id", "text", "details", "start", "end", "type", "progress"]


class EventLinkSerializer(serializers.ModelSerializer):
    class Meta:
        model = EventLink
        fields = "__all__"

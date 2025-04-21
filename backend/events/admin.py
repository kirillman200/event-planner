from django.contrib import admin
from .models import Event, EventLink


@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = ("text", "user", "type", "start", "end", "progress", "details")
    search_fields = ("text", "user__username")
    list_filter = ("type", "start")


@admin.register(EventLink)
class EventLinkAdmin(admin.ModelAdmin):
    list_display = ("id", "source", "target", "type")
    search_fields = ("source__text", "target__text")
    list_filter = ("type",)

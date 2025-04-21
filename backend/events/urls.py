from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    EventViewSet,
    EventLinkViewSet,
    register,
)

router = DefaultRouter()
router.register(r"tasks", EventViewSet, basename="tasks")
router.register(r"links", EventLinkViewSet, basename="links")

urlpatterns = [
    path("register/", register),
    path("", include(router.urls)),
]

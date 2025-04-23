from django.urls import path
from django.conf import settings
from django.conf.urls.static import static
from .views import HomeView, TopicView, LessonView


urlpatterns = [
    path('', HomeView.as_view(), name="home"),
    path('topic/<int:id>/', TopicView.as_view(), name="topic"),
    path('lesson/<int:id>/', LessonView.as_view(), name="lesson"),
   
]


if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
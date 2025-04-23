from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Topic, Lesson, Section, Content
from .serializers import TopicSerializer, LessonSerializer, SectionSerializer

class HomeView(APIView):
    def get(self, request):
        topics = Topic.objects.all()
        serializer = TopicSerializer(topics, many=True)
        return Response(serializer.data)

class TopicView(APIView):
    def get(self, request, id):
        try:
            topic = Topic.objects.get(id=id)
            lessons = Lesson.objects.filter(topic=topic)
            serializer = LessonSerializer(lessons, many=True)
            return Response(serializer.data)
        except Topic.DoesNotExist:
            return Response({"error": "Topic not found"}, status=status.HTTP_404_NOT_FOUND)
        

class LessonView(APIView):
    
    def get(self, request, id):
        

        try:
            
            lesson = Lesson.objects.get(id=id)
            sections = Section.objects.filter(lesson=lesson)
            serializer = SectionSerializer(sections, many=True, context={'request': request})
            return Response(serializer.data)
        except Lesson.DoesNotExist:
            return Response({"error": "Lesson not found"}, status=status.HTTP_404_NOT_FOUND)
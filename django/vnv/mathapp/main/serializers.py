from rest_framework import serializers
from .models import Topic, Lesson, Section, Content


# API serializers


class TopicSerializer(serializers.ModelSerializer):
    class Meta:
        model = Topic
        fields = ['id', 'title']
    
    

class LessonSerializer(serializers.ModelSerializer):
    topic = serializers.StringRelatedField()
    class Meta:
        model = Lesson
        fields = ['id', 'title', 'topic', 'text']   

class ContentSerializer(serializers.ModelSerializer):
    src = serializers.ImageField(source='image')
    class Meta:
        model = Content
        fields = ['id', 'type', 'text', 'src']
    
    def to_representation(self, instance):
        representation = super().to_representation(instance)
        request = self.context.get('request')
        if request and representation['src']:
            representation['src'] = request.build_absolute_uri(representation['src'])

        if representation['type'] == 'paragraph':
            representation.pop('src')
        else:
            representation.pop('text')
        return representation

class SectionSerializer(serializers.ModelSerializer):
    content_set = ContentSerializer(many=True, read_only=True)
    
    class Meta:
        model = Section
        fields = ['id', 'title', 'content_set']

    def get_content(self, obj):
        contents = Content.objects.filter(section=obj)
        serilizer = ContentSerializer(contents, many=True)
        return serilizer.data
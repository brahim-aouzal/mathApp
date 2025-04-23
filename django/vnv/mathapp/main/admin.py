from django.contrib import admin
from .models import Topic, Lesson, Section, Content


admin.site.register(Content)
admin.site.register(Lesson)
admin.site.register(Section)
admin.site.register(Topic)
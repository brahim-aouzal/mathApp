from django.db import models

class Topic(models.Model):
    title = models.CharField(max_length=300)
    def __str__(self):
        return self.title
    
class Lesson(models.Model):
    title = models.CharField(max_length=300)
    topic = models.ForeignKey(Topic, on_delete=models.CASCADE)
    text = models.TextField(blank=True)
    def __str__(self):
        return self.title
    
class Section(models.Model):
    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE)
    title = models.CharField(max_length=250)

    def __str__(self):
        return self.title
class Content(models.Model):
    COICES_LIST = [
        ("paragraph", "paragraph"),
        ("image", "image")
    ]
    section = models.ForeignKey(Section, on_delete=models.CASCADE)
    type = models.CharField(choices=COICES_LIST, max_length=50)
    text = models.TextField(blank=True, null=True)
    image = models.ImageField(upload_to="content/", blank=True, null=True)



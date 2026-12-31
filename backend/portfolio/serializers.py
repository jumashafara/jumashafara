from rest_framework import serializers

from .models import Certificate, Comment, Course, Education, Job, Message, Post, Profile, Project, Referee


class Lines(serializers.ReadOnlyField):
    """A one-per-line text box in admin, sent as a list."""

    def to_representation(self, value):
        return [line.strip() for line in value.splitlines() if line.strip()]


class ProfileSerializer(serializers.ModelSerializer):
    skills = Lines()
    languages = Lines()

    class Meta:
        model = Profile
        exclude = ['id']


class JobSerializer(serializers.ModelSerializer):
    highlights = Lines()

    class Meta:
        model = Job
        exclude = ['id']


class EducationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Education
        exclude = ['id']


class CertificateSerializer(serializers.ModelSerializer):
    topics = Lines()

    class Meta:
        model = Certificate
        exclude = ['id', 'order']


class RefereeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Referee
        fields = ['name', 'role']


class CommentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Comment
        exclude = ['id', 'order']


class ProjectSerializer(serializers.ModelSerializer):
    technologies = Lines()

    class Meta:
        model = Project
        fields = ['slug', 'title', 'summary', 'technologies', 'url']


class CourseSerializer(serializers.ModelSerializer):
    topics = Lines()

    class Meta:
        model = Course
        fields = ['slug', 'title', 'summary', 'level', 'duration', 'topics']


class PostSerializer(serializers.ModelSerializer):
    categories = Lines()

    class Meta:
        model = Post
        fields = ['slug', 'title', 'summary', 'date', 'categories']


def with_body(serializer):
    """The same fields plus the text, for the page of one project, course or post."""
    meta = type('Meta', (serializer.Meta,), {'fields': [*serializer.Meta.fields, 'body']})
    return type(f'{serializer.__name__}WithBody', (serializer,), {'Meta': meta})


class MessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Message
        fields = ['name', 'email', 'topic', 'message']

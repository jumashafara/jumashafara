from rest_framework import generics
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

from . import notify
from .models import Certificate, Comment, Course, Education, Job, Post, Profile, Project, Referee
from .serializers import (
    CertificateSerializer,
    CommentSerializer,
    CourseSerializer,
    EducationSerializer,
    JobSerializer,
    MessageSerializer,
    PostSerializer,
    ProfileSerializer,
    ProjectSerializer,
    RefereeSerializer,
    with_body,
)


class SiteView(APIView):
    """What the website needs to draw every list. Page text comes from the detail views."""

    def get(self, request):
        profile = Profile.objects.first()
        lists = {
            'jobs': (JobSerializer, Job.objects.all()),
            'education': (EducationSerializer, Education.objects.all()),
            'certificates': (CertificateSerializer, Certificate.objects.all()),
            'referees': (RefereeSerializer, Referee.objects.all()),
            'comments': (CommentSerializer, Comment.objects.all()),
            'projects': (ProjectSerializer, Project.objects.filter(is_published=True)),
            'courses': (CourseSerializer, Course.objects.filter(is_published=True)),
            'posts': (PostSerializer, Post.objects.filter(is_published=True)),
        }
        return Response({
            'profile': ProfileSerializer(profile).data if profile else None,
            **{name: serializer(rows, many=True).data for name, (serializer, rows) in lists.items()},
        })


class PageView(generics.RetrieveAPIView):
    lookup_field = 'slug'


class ProjectView(PageView):
    queryset = Project.objects.filter(is_published=True)
    serializer_class = with_body(ProjectSerializer)


class CourseView(PageView):
    queryset = Course.objects.filter(is_published=True)
    serializer_class = with_body(CourseSerializer)


class PostView(PageView):
    queryset = Post.objects.filter(is_published=True)
    serializer_class = with_body(PostSerializer)


class MessageCreate(APIView):
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'messages'

    def post(self, request):
        # Hidden field people never see. Bots fill it, and get a reply that looks normal.
        if request.data.get('website'):
            return Response({'saved': True}, status=201)
        serializer = MessageSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        notify.new_message(serializer.save())
        return Response({'saved': True}, status=201)

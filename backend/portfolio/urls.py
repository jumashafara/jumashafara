from django.urls import path

from . import views

app_name = 'portfolio'

urlpatterns = [
    path('site/', views.SiteView.as_view(), name='site'),
    path('projects/<slug:slug>/', views.ProjectView.as_view(), name='project'),
    path('courses/<slug:slug>/', views.CourseView.as_view(), name='course'),
    path('posts/<slug:slug>/', views.PostView.as_view(), name='post'),
    path('messages/', views.MessageCreate.as_view(), name='messages'),
]

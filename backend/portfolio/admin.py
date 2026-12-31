from django.conf import settings
from django.contrib import admin
from django.utils.html import format_html

from .models import Certificate, Comment, Course, Education, Job, Message, Post, Profile, Project, Referee


@admin.register(Message)
class MessageAdmin(admin.ModelAdmin):
    list_display = ['name', 'topic', 'status', 'reply', 'created_at']
    list_editable = ['status']
    list_filter = ['status', 'topic']
    search_fields = ['name', 'email', 'message']
    readonly_fields = ['created_at']

    @admin.display(description='Email')
    def reply(self, message):
        return format_html('<a href="mailto:{}">{}</a>', message.email, message.email)


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    def has_add_permission(self, request):
        return not Profile.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False


class PageAdmin(admin.ModelAdmin):
    prepopulated_fields = {'slug': ['title']}
    search_fields = ['title', 'summary', 'body']
    list_editable = ['is_published']
    folder = ''

    @admin.display(description='Page')
    def page(self, item):
        if not item.is_published:
            return '-'
        return format_html(
            '<a href="{}/{}/{}" target="_blank" rel="noopener">Open</a>', settings.FRONTEND_URL, self.folder, item.slug,
        )


@admin.register(Project)
class ProjectAdmin(PageAdmin):
    folder = 'projects'
    list_display = ['title', 'url', 'order', 'is_published', 'page']


@admin.register(Course)
class CourseAdmin(PageAdmin):
    folder = 'courses'
    list_display = ['title', 'level', 'duration', 'order', 'is_published', 'page']


@admin.register(Post)
class PostAdmin(PageAdmin):
    folder = 'blog'
    list_display = ['title', 'date', 'is_published', 'page']


@admin.register(Job)
class JobAdmin(admin.ModelAdmin):
    list_display = ['title', 'organisation', 'start_date', 'end_date']


@admin.register(Education)
class EducationAdmin(admin.ModelAdmin):
    list_display = ['award', 'school', 'start_year', 'end_year']


@admin.register(Certificate)
class CertificateAdmin(admin.ModelAdmin):
    list_display = ['title', 'issuer', 'issued', 'url', 'order']


@admin.register(Referee)
class RefereeAdmin(admin.ModelAdmin):
    list_display = ['name', 'role', 'order']


@admin.register(Comment)
class CommentAdmin(admin.ModelAdmin):
    list_display = ['author', 'text', 'video', 'order']

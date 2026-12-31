from django.db import models

ONE_PER_LINE = 'One per line'


class Profile(models.Model):
    """Who the site is about. There is one."""
    name = models.CharField(max_length=200)
    headline = models.CharField(max_length=200, help_text='Under the name on the CV')
    summary = models.TextField(help_text='The profile paragraph on the CV')
    about = models.TextField(help_text='On the home page. Markdown.')
    location = models.CharField(max_length=200, blank=True)
    email = models.EmailField()
    phone = models.CharField(max_length=30, blank=True)
    skills = models.TextField(blank=True, help_text='One group per line, for example: Programming: Python, JavaScript')
    languages = models.TextField(blank=True, help_text='One per line, for example: English: Full professional proficiency')

    class Meta:
        verbose_name_plural = 'profile'

    def __str__(self):
        return self.name


class Job(models.Model):
    title = models.CharField(max_length=200)
    organisation = models.CharField(max_length=200)
    place = models.CharField(max_length=200, blank=True)
    start_date = models.DateField(help_text='Any day in the month it started')
    end_date = models.DateField(null=True, blank=True, help_text='Empty while you still work there')
    highlights = models.TextField(blank=True, help_text=ONE_PER_LINE)

    class Meta:
        ordering = [models.F('end_date').desc(nulls_first=True), '-start_date']

    def __str__(self):
        return f'{self.title}, {self.organisation}'


class Education(models.Model):
    school = models.CharField(max_length=200)
    award = models.CharField(max_length=200)
    start_year = models.PositiveSmallIntegerField()
    end_year = models.PositiveSmallIntegerField()

    class Meta:
        ordering = ['-end_year']
        verbose_name_plural = 'education'

    def __str__(self):
        return f'{self.award}, {self.school}'


class Certificate(models.Model):
    title = models.CharField(max_length=200)
    issuer = models.CharField(max_length=200)
    issued = models.DateField(null=True, blank=True, help_text='Any day in the month it was issued')
    topics = models.TextField(blank=True, help_text=ONE_PER_LINE)
    url = models.URLField(blank=True, help_text='Where anyone can check it')
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']

    def __str__(self):
        return self.title


class Referee(models.Model):
    """Name and role only: their phone and email are given on request."""
    name = models.CharField(max_length=200)
    role = models.CharField(max_length=200)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']

    def __str__(self):
        return self.name


class Comment(models.Model):
    """What someone wrote under one of Juma's TikTok videos, word for word."""
    text = models.TextField(max_length=500, help_text='Exactly as they wrote it')
    author = models.CharField(max_length=200, help_text='The name shown on TikTok')
    video = models.CharField(max_length=200, help_text='What the video is about')
    url = models.URLField(help_text='The address of the video')
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']

    def __str__(self):
        return f'{self.author}: {self.text[:50]}'


class Page(models.Model):
    """What a project, a course and a post have in common."""
    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=200, unique=True, help_text='The web address. Changing it breaks old links.')
    summary = models.TextField(max_length=500)
    body = models.TextField(help_text='Markdown')
    is_published = models.BooleanField(default=False, help_text='Show on the website')

    class Meta:
        abstract = True

    def __str__(self):
        return self.title


class Project(Page):
    technologies = models.TextField(blank=True, help_text=ONE_PER_LINE)
    url = models.URLField(blank=True, help_text='Where it is live. Leave empty if it is not.')
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']


class Course(Page):
    LEVEL_CHOICES = [(level, level) for level in ('Beginner', 'Intermediate', 'Advanced')]

    level = models.CharField(max_length=20, choices=LEVEL_CHOICES)
    duration = models.CharField(max_length=50, help_text='For example: 6 weeks')
    topics = models.TextField(blank=True, help_text=ONE_PER_LINE)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']


class Post(Page):
    date = models.DateField()
    categories = models.TextField(blank=True, help_text=ONE_PER_LINE)

    class Meta:
        ordering = ['-date']


class Message(models.Model):
    """Someone who wrote through the contact form."""
    TOPIC_CHOICES = [
        ('project', 'A project'),
        ('role', 'A data science role'),
        ('teaching', 'A course or training'),
        ('other', 'Something else'),
    ]
    STATUS_CHOICES = [('new', 'New'), ('replied', 'Replied'), ('closed', 'Closed')]

    name = models.CharField(max_length=200)
    email = models.EmailField()
    topic = models.CharField(max_length=10, choices=TOPIC_CHOICES)
    message = models.TextField(max_length=3000)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='new')
    notes = models.TextField(blank=True, help_text='Only you see this')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.name}, {self.created_at:%d %b %Y}'

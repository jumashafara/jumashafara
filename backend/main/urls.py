from django.contrib import admin
from django.urls import include, path
from django.views.generic import RedirectView

admin.site.site_header = 'Juma Shafara'
admin.site.site_title = 'Juma Shafara'
admin.site.index_title = 'Website content and messages'

urlpatterns = [
    path('', RedirectView.as_view(pattern_name='admin:index')),
    path('admin/', admin.site.urls),
    path('', include('portfolio.urls')),
]

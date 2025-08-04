import pytest
from api.models.post import Post

@pytest.mark.django_db
def test_post_model():
    post = Post.objects.create(title='Test Post', message='Test Content')
    assert post.title == 'Test Post'
    assert post.message == 'Test Content'
    assert post.id is not None

@pytest.mark.django_db
def test_post_model_str():
    post = Post.objects.create(title='Test Post', message='Test Content')
    assert str(post) == 'Test Post'

@pytest.mark.django_db
def test_post_model_required_fields():
    with pytest.raises(Exception):
        Post.objects.create(title=None, message="This is a test message")

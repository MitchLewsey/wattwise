import pytest
from django.test import Client
from api.views.posts import posts

from api.lib.token import generate_token
from api.models.post import Post

def generate_token_test(user_id):
    return generate_token(user_id)

@pytest.mark.django_db
def test_get_all_posts():
    client = Client()
    token = generate_token_test(1)
    response = client.get('/api/posts', HTTP_AUTHORIZATION=f'Bearer {token}')
    assert response.status_code == 200
    # check the list of posts is empty
    assert len(response.json()['posts']) == 0

@pytest.mark.django_db
def test_create_post():
    client = Client()
    token = generate_token_test(1)
    response = client.post('/api/posts', {
        'title': 'Test Post',
        'message': 'This is a test message'
    }, content_type='application/json', HTTP_AUTHORIZATION=f'Bearer {token}')
    assert response.status_code == 201
    print(f"Response line 29: {response.json()}")
    assert response.json()['message'] == 'Post created'
    assert response.json()['token'] is not None

    # Verify post was actually created in the test database
    created_post = Post.objects.get(title='Test Post')
    assert created_post is not None
    assert created_post.title == 'Test Post'
    assert created_post.message == 'This is a test message'
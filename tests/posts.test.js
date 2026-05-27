const request = require('supertest');
const app = require('../src/index');

describe('GET /api/posts', () => {
  it('returns list of posts', async () => {
    const res = await request(app).get('/api/posts');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});

describe('POST /api/posts', () => {
  it('rejects missing fields', async () => {
    const res = await request(app).post('/api/posts').send({ title: 'No body' });
    expect(res.status).toBe(400);
  });

  // This test exposes BUG-3
  it('rejects non-existent authorId', async () => {
    const res = await request(app)
      .post('/api/posts')
      .send({ title: 'Ghost post', body: 'Written by nobody', authorId: '9999' });
    expect(res.status).toBe(400);
  });

  it('creates post with valid data', async () => {
    const res = await request(app)
      .post('/api/posts')
      .send({ title: 'New post', body: 'Content here', authorId: '1' });
    expect(res.status).toBe(201);
    expect(res.body.id).toBeDefined();
  });
});

describe('PUT /api/posts', () => {
  it('replaces all posts', async () => {
    const newPosts = [
      { id: 'new-1', title: 'Post 1', body: 'Body 1', authorId: '1' },
      { id: 'new-2', title: 'Post 2', body: 'Body 2', authorId: '1' }
    ];
    const res = await request(app).put('/api/posts').send({ posts: newPosts });
    expect(res.status).toBe(200);
    expect(res.body.posts).toEqual(newPosts);
  });

  it('rejects non-array posts', async () => {
    const res = await request(app).put('/api/posts').send({ posts: 'not-array' });
    expect(res.status).toBe(400);
  });

  it('rejects posts without valid id', async () => {
    const res = await request(app).put('/api/posts').send({ posts: [{ title: 'No id' }] });
    expect(res.status).toBe(400);
  });

  it('rejects posts with non-existent authorId', async () => {
    const res = await request(app).put('/api/posts').send({ posts: [{ id: 'p1', title: 'Test', body: 'Body', authorId: 'nonexistent' }] });
    expect(res.status).toBe(400);
  });
});

describe('DELETE /api/posts/:id', () => {
  it('returns 404 for missing post', async () => {
    const res = await request(app).delete('/api/posts/9999');
    expect(res.status).toBe(404);
  });
});

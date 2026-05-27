const request = require('supertest');
const app = require('../src/index');

describe('GET /api/users', () => {
  it('returns list of users', async () => {
    const res = await request(app).get('/api/users');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});

describe('GET /api/users/:id', () => {
  it('returns user when found', async () => {
    const res = await request(app).get('/api/users/1');
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('Alice');
  });

  // This test exposes BUG-2
  it('returns 404 when user not found', async () => {
    const res = await request(app).get('/api/users/9999');
    expect(res.status).toBe(404);
  });
});

describe('PATCH /api/users/:id', () => {
  it('partially updates user fields', async () => {
    const res = await request(app)
      .patch('/api/users/1')
      .send({ name: 'Alice Updated' });
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('Alice Updated');
    expect(res.body.email).toBeDefined();
  });

  it('returns 404 for non-existent user', async () => {
    const res = await request(app)
      .patch('/api/users/9999')
      .send({ name: 'Ghost' });
    expect(res.status).toBe(404);
  });

  it('updates only provided fields', async () => {
    const res = await request(app)
      .patch('/api/users/2')
      .send({ age: 35 });
    expect(res.status).toBe(200);
    expect(res.body.age).toBe(35);
    expect(res.body.name).toBe('Bob');
  });
});

describe('POST /api/users', () => {
  // This test exposes BUG-1
  it('rejects request without required fields', async () => {
    const res = await request(app).post('/api/users').send({});
    expect(res.status).toBe(400);
  });

  it('creates a user with valid data', async () => {
    const res = await request(app)
      .post('/api/users')
      .send({ name: 'Carol', email: 'carol@example.com', age: 28 });
    expect(res.status).toBe(201);
    expect(res.body.id).toBeDefined();
  });
});

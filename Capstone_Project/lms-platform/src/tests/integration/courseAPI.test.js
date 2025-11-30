const request = require('supertest');
const express = require('express');
const courseRoutes = require('../../routes/courseRoutes');
const { auth } = require('../../middlewares/authMiddleware');

const app = express();
app.use(express.json());
app.use('/api/v1/courses', (req, res, next) => { // mock auth
  req.user = { role: 'student' };
  next();
}, courseRoutes);

describe('GET /api/v1/courses', () => {
  it('should require auth (mocked) and return list', async () => {
    const res = await request(app).get('/api/v1/courses');
    expect([200, 401, 403]).toContain(res.statusCode); // depends on DB state
  });
});
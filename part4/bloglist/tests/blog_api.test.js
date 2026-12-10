const {
    test,
    after,
    before,
    beforeEach,
} = require('node:test')

const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const Blog = require('../models/blog')
const config = require('../utils/config')

const api = supertest(app)

const initialBlogs = [
    {
        title: 'First blog',
        author: 'Author One',
        url: 'https://example.com/1',
        likes: 5,
    },
    {
        title: 'Second blog',
        author: 'Author Two',
        url: 'https://example.com/2',
        likes: 10,
    },
]

before(async () => {
    await mongoose.connect(config.MONGODB_URL)
})

beforeEach(async () => {
    await Blog.deleteMany({})
    await Blog.insertMany(initialBlogs)
})

test('blogs are returned as json', async () => {
  const response = await api
    .get('/api/blogs')
    .expect(200)
    .expect('Content-Type', /application\/json/)

  assert.strictEqual(response.body.length, initialBlogs.length)
})

test('blogs have id property instead of _id', async () => {
  const response = await api.get('/api/blogs')

  const blogs = response.body

  assert.ok(blogs[0].id)
  assert.strictEqual(blogs[0]._id, undefined)
})

after(async () => {
    await mongoose.connection.close()
})


test('a valid blog can be added', async () => {
  const newBlog = {
    title: 'Testing with SuperTest',
    author: 'Test Author',
    url: 'https://example.com/testing',
    likes: 12,
  }

  await api
    .post('/api/blogs')
    .send(newBlog)
    .expect(201)
    .expect('Content-Type', /application\/json/)

  const response = await api.get('/api/blogs')

  assert.strictEqual(response.body.length, initialBlogs.length + 1)

  const titles = response.body.map(blog => blog.title)
  assert(titles.includes('Testing with SuperTest'))
})
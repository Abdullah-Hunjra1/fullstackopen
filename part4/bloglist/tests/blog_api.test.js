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
const User = require('../models/user')
const jwt = require('jsonwebtoken')

const api = supertest(app)

let token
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
  await User.deleteMany({})

  await Blog.insertMany(initialBlogs)

  const testUser = new User({
    username: 'testuser',
    name: 'Test User',
    passwordHash: 'testpasswordhash',
  })

  const savedUser = await testUser.save()

  token = jwt.sign(
    { username: savedUser.username, id: savedUser._id },
    config.JWT_SECRET
  )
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
    .set('Authorization', `Bearer ${token}`)
    .send(newBlog)
    .expect(201)
    .expect('Content-Type', /application\/json/)

  const response = await api.get('/api/blogs')

  assert.strictEqual(response.body.length, initialBlogs.length + 1)

  const titles = response.body.map(blog => blog.title)
  assert(titles.includes('Testing with SuperTest'))
})


test('missing likes defaults to zero', async () => {
  const newBlog = {
    title: 'Blog without likes',
    author: 'Test Author',
    url: 'https://example.com/no-likes',
  }

  const response = await api
    .post('/api/blogs')
    .set('Authorization', `Bearer ${token}`)
    .send(newBlog)
    .expect(201)

  assert.strictEqual(response.body.likes, 0)
})

test('blog creation fails with status 401 if token is not provided', async () => {
  const newBlog = {
    title: 'New Blog',
    author: 'Test Author',
    url: 'https://example.com/new',
    likes: 5,
  }

  await api
    .post('/api/blogs')
    .send(newBlog)
    .expect(401)
})

test('missing title returns 400', async () => {
  const newBlog = {
    author: 'Test Author',
    url: 'https://example.com/no-title',
    likes: 5,
  }

  await api
    .post('/api/blogs')
    .set('Authorization', `Bearer ${token}`)
    .send(newBlog)
    .expect(400)
})

test('missing url returns 400', async () => {
  const newBlog = {
    title: 'Blog without URL',
    author: 'Test Author',
    likes: 5,
  }

  await api
    .post('/api/blogs')
    .set('Authorization', `Bearer ${token}`)
    .send(newBlog)
    .expect(400)
})


test('a blog can be deleted by its creator', async () => {
  const blogsAtStart = await api.get('/api/blogs')
  const blogToDelete = blogsAtStart.body[0]

  // Create a blog belonging to the test user
  const newBlog = {
    title: 'Blog to delete',
    author: 'Test Author',
    url: 'https://example.com/delete',
    likes: 5,
  }

  const createdBlog = await api
    .post('/api/blogs')
    .set('Authorization', `Bearer ${token}`)
    .send(newBlog)
    .expect(201)

  await api
    .delete(`/api/blogs/${createdBlog.body.id}`)
    .set('Authorization', `Bearer ${token}`)
    .expect(204)

  const blogsAfterDelete = await api.get('/api/blogs')

  assert.strictEqual(
    blogsAfterDelete.body.length,
    blogsAtStart.body.length
  )
})

test('a blog cannot be deleted by a different user', async () => {
  const blogsAtStart = await api.get('/api/blogs')
  const blogToDelete = blogsAtStart.body[0]

  const anotherUser = new User({
    username: 'anotheruser',
    name: 'Another User',
    passwordHash: 'passwordhash',
  })

  const savedUser = await anotherUser.save()

  const anotherToken = jwt.sign(
    { username: savedUser.username, id: savedUser._id },
    config.JWT_SECRET
  )

  await api
    .delete(`/api/blogs/${blogToDelete.id}`)
    .set('Authorization', `Bearer ${anotherToken}`)
    .expect(403)

  const blogsAfterDelete = await api.get('/api/blogs')

  assert.strictEqual(
    blogsAfterDelete.body.length,
    blogsAtStart.body.length
  )
})

test('a blog likes can be updated', async () => {
  const blogsAtStart = await api.get('/api/blogs')
  const blogToUpdate = blogsAtStart.body[0]

  const updatedBlog = {
    ...blogToUpdate,
    likes: blogToUpdate.likes + 10,
  }

  const response = await api
    .put(`/api/blogs/${blogToUpdate.id}`)
    .send(updatedBlog)
    .expect(200)

  assert.strictEqual(
    response.body.likes,
    blogToUpdate.likes + 10
  )
})

test('deleting a blog fails with status 401 if token is missing', async () => {
  const blogs = await api.get('/api/blogs')
  const blogToDelete = blogs.body[0]

  await api
    .delete(`/api/blogs/${blogToDelete.id}`)
    .expect(401)
})
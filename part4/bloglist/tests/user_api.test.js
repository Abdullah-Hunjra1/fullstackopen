
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const User = require('../models/user')
const config = require('../utils/config')
const { before, beforeEach, after, test } = require('node:test')
const assert = require('node:assert')

const api = supertest(app)

before(async () => {
  await mongoose.connect(config.MONGODB_URL)
})

beforeEach(async () => {
  await User.deleteMany({})
})

after(async () => {
  await mongoose.connection.close()
})

test('a valid user can be created', async () => {
  const newUser = {
    username: 'abdullah',
    name: 'Abdullah',
    password: 'secret123',
  }

  const response = await api
    .post('/api/users')
    .send(newUser)
    .expect(201)

  assert.strictEqual(response.body.username, 'abdullah')
  assert.strictEqual(response.body.name, 'Abdullah')
  assert.strictEqual(response.body.passwordHash, undefined)

  const savedUser = await User.findOne({ username: 'abdullah' })
  assert(savedUser.passwordHash)
  assert.notStrictEqual(savedUser.passwordHash, newUser.password)
})

test('username is required', async () => {
  await api
    .post('/api/users')
    .send({ password: 'secret123' })
    .expect(400)
})

test('password is required', async () => {
  await api
    .post('/api/users')
    .send({ username: 'abdullah' })
    .expect(400)
})

test('username must have at least 3 characters', async () => {
  await api
    .post('/api/users')
    .send({ username: 'ab', password: 'secret123' })
    .expect(400)
})

test('password must have at least 3 characters', async () => {
  await api
    .post('/api/users')
    .send({ username: 'abdullah', password: 'ab' })
    .expect(400)
})

test('username must be unique', async () => {
  const user = {
    username: 'abdullah',
    name: 'Abdullah',
    password: 'secret123',
  }

  await api.post('/api/users').send(user).expect(201)

  await api.post('/api/users').send(user).expect(400)
})


const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const User = require('../models/user')
const config = require('../utils/config')
const { before, beforeEach, after, test } = require('node:test')
const assert = require('node:assert')
const bcrypt = require('bcrypt')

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



test('login succeeds with correct credentials', async () => {
  const passwordHash = await bcrypt.hash('secret123', 10)

  const user = new User({
    username: 'loginuser',
    name: 'Login User',
    passwordHash,
  })

  await user.save()

  const response = await api
    .post('/api/login')
    .send({
      username: 'loginuser',
      password: 'secret123',
    })
    .expect(200)

  assert(response.body.token)
  assert.strictEqual(response.body.username, 'loginuser')
  assert.strictEqual(response.body.name, 'Login User')
})

test('login fails with incorrect password', async () => {
  const passwordHash = await bcrypt.hash('secret123', 10)

  await new User({
    username: 'loginuser',
    name: 'Login User',
    passwordHash,
  }).save()

  await api
    .post('/api/login')
    .send({
      username: 'loginuser',
      password: 'wrongpassword',
    })
    .expect(401)
})

test('login fails with unknown username', async () => {
  await api
    .post('/api/login')
    .send({
      username: 'unknownuser',
      password: 'secret123',
    })
    .expect(401)
})

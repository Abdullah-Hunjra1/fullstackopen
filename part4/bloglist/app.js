const express = require('express')
const blogsRouter = require('./controllers/blogs')
const usersRouter = require('./controllers/users')
const loginRouter = require('./controllers/login')
const middleware = require('./utils/middleware')
const Blog = require('./models/blog')
const User = require('./models/user')

const app = express()

app.use(express.json())

app.use(middleware.tokenExtractor)
app.use(middleware.userExtractor)

if (process.env.NODE_ENV === 'test') {
    app.delete('/api/testing/reset', async (request, response) => {
        await Blog.deleteMany({})
        await User.deleteMany({})

        response.status(204).end()
    })
}

app.use('/api/blogs', blogsRouter)
app.use('/api/users', usersRouter)
app.use('/api/login', loginRouter)

module.exports = app
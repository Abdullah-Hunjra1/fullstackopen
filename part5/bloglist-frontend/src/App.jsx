
import { useState, useEffect } from 'react'
import Blog from './components/Blog'
import blogService from './services/blogs'
import loginService from './services/login'

import Notification from './components/Notification'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const [notification, setNotification] = useState(null)
  const [notificationType, setNotificationType] = useState('success')
  const [showBlogForm, setShowBlogForm] = useState(false)

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBloglistUser')

    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      setUser(user)
    }
  }, [])

  useEffect(() => {
    blogService.getAll().then(blogs => {
      setBlogs(blogs)
    })
  }, [])

  const handleLogin = async (event) => {
    event.preventDefault()

    try {
      const loggedInUser = await loginService.login({
        username,
        password,
      })

      setUser(loggedInUser)
      window.localStorage.setItem(
        'loggedBloglistUser',
        JSON.stringify(loggedInUser)
      )
      setUsername('')
      setPassword('')
    } catch {
      console.log('Login failed')
    }
  }

  if (user === null) {
    return (
      <div>
        <h2>Log in to application</h2>

        <form onSubmit={handleLogin}>
          <div>
            username
            <input
              value={username}
              onChange={({ target }) => setUsername(target.value)}
            />
          </div>

          <div>
            password
            <input
              type="password"
              value={password}
              onChange={({ target }) => setPassword(target.value)}
            />
          </div>

          <button type="submit">login</button>
        </form>
      </div>
    )
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBloglistUser')
    setUser(null)
  }

  const handleCreateBlog = async (event) => {
    event.preventDefault()

    const newBlog = {
      title,
      author,
      url,
    }

    try {
      const createdBlog = await blogService.create(
        newBlog,
        user.token
      )

      setBlogs(blogs.concat(createdBlog))
      setTitle('')
      setAuthor('')
      setUrl('')
      setShowBlogForm(false)

      showNotification(
        `A new blog "${createdBlog.title}" by ${createdBlog.author} added`,
        'success'
      )
    } catch {
      showNotification('Creating blog failed', 'error')
    }
  }

  const showNotification = (message, type = 'success') => {
    setNotification(message)
    setNotificationType(type)

    setTimeout(() => {
      setNotification(null)
    }, 5000)
  }

  return (
    <div>
      <h2>blogs</h2>

      <Notification
        message={notification}
        type={notificationType}
      />

      <p>
        {user.name} logged in
        <button onClick={handleLogout}>logout</button>
      </p>

      {!showBlogForm && (
        <button onClick={() => setShowBlogForm(true)}>
          create new blog
        </button>
      )}

      {showBlogForm && (
        <div>
          <h3>Create new blog</h3>

          <form onSubmit={handleCreateBlog}>
            <div>
              title
              <input
                value={title}
                onChange={({ target }) => setTitle(target.value)}
              />
            </div>

            <div>
              author
              <input
                value={author}
                onChange={({ target }) => setAuthor(target.value)}
              />
            </div>

            <div>
              url
              <input
                value={url}
                onChange={({ target }) => setUrl(target.value)}
              />
            </div>

            <button type="submit">create</button>
            <button type="button" onClick={() => setShowBlogForm(false)}>
              cancel
            </button>
          </form>
        </div>
      )}

      {blogs.map(blog =>
        <Blog key={blog.id} blog={blog} />
      )}
    </div>
  )
}

export default App

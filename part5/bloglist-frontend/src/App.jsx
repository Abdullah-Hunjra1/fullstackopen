
import { useState, useEffect } from 'react'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import blogService from './services/blogs'
import loginService from './services/login'

import Notification from './components/Notification'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)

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

  const handleCreateBlog = async (newBlog) => {
    try {
      const createdBlog = await blogService.create(
        newBlog,
        user.token
      )

      setBlogs(blogs.concat(createdBlog))
      setShowBlogForm(false)

      showNotification(
        `A new blog "${createdBlog.title}" by ${createdBlog.author} added`,
        'success'
      )

      return true
    } catch {
      showNotification('Creating blog failed', 'error')
      return false
    }
  }

  const handleLike = async (blog) => {
    const updatedBlogData = {
      ...blog,
      user: blog.user.id || blog.user._id,
      likes: blog.likes + 1,
    }

    try {
      const updatedBlog = await blogService.update(
        blog.id,
        updatedBlogData
      )

      setBlogs(blogs.map(b =>
        b.id === blog.id ? updatedBlog : b
      ))
    } catch (error) {
      console.log('Updating blog failed', error)
    }
  }

  const handleDelete = async (blog) => {
    const confirmDelete = window.confirm(
      `Remove blog "${blog.title}" by ${blog.author}?`
    )

    if (!confirmDelete) {
      return
    }

    try {
      await blogService.remove(blog.id, user.token)

      setBlogs(blogs.filter(b => b.id !== blog.id))

      showNotification(
        `Blog "${blog.title}" removed`,
        'success'
      )
    } catch {
      showNotification('Deleting blog failed', 'error')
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
        <BlogForm
          createBlog={handleCreateBlog}
          cancel={() => setShowBlogForm(false)}
        />
      )}

      {[...blogs]
        .sort((a, b) => b.likes - a.likes)
        .map(blog =>
          <Blog
            key={blog.id}
            blog={blog}
            onLike={handleLike}
            onDelete={handleDelete}
            currentUser={user}
          />
        )}
    </div>
  )
}

export default App

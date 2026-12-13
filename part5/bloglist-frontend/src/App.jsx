
import { useState, useEffect } from 'react'
import {
  Link,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from 'react-router-dom'

import Blog from './components/Blog'
import BlogDetails from './components/BlogDetails'
import BlogForm from './components/BlogForm'
import Notification from './components/Notification'
import blogService from './services/blogs'
import loginService from './services/login'

const LoginForm = ({
  username,
  password,
  setUsername,
  setPassword,
  handleLogin,
}) => (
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

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [blogsLoaded, setBlogsLoaded] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)

  const [notification, setNotification] = useState(null)
  const [notificationType, setNotificationType] = useState('success')

  const navigate = useNavigate()

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBloglistUser')

    if (loggedUserJSON) {
      setUser(JSON.parse(loggedUserJSON))
    }
  }, [])

  useEffect(() => {
    blogService.getAll()
      .then(blogs => {
        setBlogs(blogs)
        setBlogsLoaded(true)
      })
      .catch(error => {
        console.error('Fetching blogs failed', error)
        setBlogsLoaded(true)
      })
  }, [])

  const showNotification = (message, type = 'success') => {
    setNotification(message)
    setNotificationType(type)

    setTimeout(() => {
      setNotification(null)
    }, 5000)
  }

  const handleLogin = async (event) => {
    event.preventDefault()

    try {
      const loggedInUser = await loginService.login({
        username,
        password,
      })

      window.localStorage.setItem(
        'loggedBloglistUser',
        JSON.stringify(loggedInUser)
      )

      setUser(loggedInUser)
      setUsername('')
      setPassword('')
      navigate('/')
    } catch {
      showNotification('Wrong username or password', 'error')
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBloglistUser')
    setUser(null)
    navigate('/')
  }

  const handleCreateBlog = async (newBlog) => {
    try {
      const createdBlog = await blogService.create(newBlog, user.token)

      setBlogs(blogs.concat(createdBlog))

      showNotification(
        `A new blog "${createdBlog.title}" by ${createdBlog.author} added`,
        'success'
      )

      navigate('/')
      return true
    } catch {
      showNotification('Creating blog failed', 'error')
      return false
    }
  }

  const handleLike = async (blog) => {
    if (!user) return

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
    if (!user) return

    const confirmDelete = window.confirm(
      `Remove blog "${blog.title}" by ${blog.author}?`
    )

    if (!confirmDelete) return

    try {
      await blogService.remove(blog.id, user.token)

      setBlogs(blogs.filter(b => b.id !== blog.id))

      showNotification(
        `Blog "${blog.title}" removed`,
        'success'
      )

      navigate('/')
    } catch {
      showNotification('Deleting blog failed', 'error')
    }
  }

  const sortedBlogs = [...blogs].sort(
    (a, b) => b.likes - a.likes
  )

  return (
    <div>
      <nav>
        <Link to="/">blogs</Link>{' '}

        {user ? (
          <>
            <Link to="/add">create new blog
              <BlogForm
                createBlog={handleCreateBlog}
                cancel={() => navigate('/')}
              />
            </Link>{' '}
            {user.name} logged in{' '}
            <button onClick={handleLogout}>logout</button>
          </>
        ) : (
          <Link to="/login">login</Link>
        )}
      </nav>

      <Notification
        message={notification}
        type={notificationType}
      />

      <Routes>
        <Route
          path="/"
          element={
            <div>
              <h2>blogs</h2>

              {sortedBlogs.map(blog => (
                <Blog
                  key={blog.id}
                  blog={blog}
                  onLike={handleLike}
                  onDelete={handleDelete}
                  currentUser={user}
                />
              ))}
            </div>
          }
        />

        <Route
          path="/blogs/:id"
          element={
            <BlogDetails
              blogs={blogs}
              blogsLoaded={blogsLoaded}
              currentUser={user}
              onLike={handleLike}
              onDelete={handleDelete}
            />
          }
        />

        <Route
          path="/add"
          element={
            user ? (
              <div>
                <h2>Create new blog</h2>
                <BlogForm createBlog={handleCreateBlog} />
              </div>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/login"
          element={
            user ? (
              <Navigate to="/" replace />
            ) : (
              <LoginForm
                username={username}
                password={password}
                setUsername={setUsername}
                setPassword={setPassword}
                handleLogin={handleLogin}
              />
            )
          }
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </div>
  )
}

export default App

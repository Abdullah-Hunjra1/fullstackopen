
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
import styled from 'styled-components'



const FormCard = styled.section`
  width: min(100% - 32px, 440px);
  margin: 64px auto;
  padding: 36px;
  background: #fffefa;
  border: 1px solid #e5e3da;
  border-radius: 8px;
  box-shadow: 0 8px 28px rgba(39, 45, 39, 0.045);
`

const FormHeading = styled.h2`
  margin: 0 0 28px;
  color: #292d29;
  font-family: 'Playfair Display', serif;
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.5px;
`

const FormLayout = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`

const FormField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

const FormLabel = styled.label`
  color: #454b44;
  font-size: 13px;
  font-weight: 600;
`

const FormInput = styled.input`
  width: 100%;
  min-height: 46px;
  padding: 11px 13px;
  color: #292d29;
  background: #fff;
  border: 1px solid #d9dcd3;
  border-radius: 5px;
  outline: none;
  transition: border-color 150ms ease, box-shadow 150ms ease;

  &:focus {
    border-color: #426b50;
    box-shadow: 0 0 0 3px rgba(66, 107, 80, 0.12);
  }
`

const PrimaryButton = styled.button`
  min-height: 46px;
  padding: 11px 20px;
  color: #fff;
  background: #315b40;
  border: 1px solid #315b40;
  border-radius: 5px;
  font-weight: 600;
  transition: background 150ms ease, border-color 150ms ease;

  &:hover {
    background: #254832;
    border-color: #254832;
  }

  &:focus-visible {
    outline: 3px solid rgba(49, 91, 64, 0.25);
    outline-offset: 2px;
  }
`

const LoginForm = ({
  username,
  password,
  setUsername,
  setPassword,
  handleLogin,
}) => (
  <FormCard>
    <FormHeading>Welcome back</FormHeading>

    <FormLayout onSubmit={handleLogin}>
      <FormField>
        <FormLabel htmlFor="login-username">Username</FormLabel>
        <FormInput
          id="login-username"
          name="username"
          value={username}
          onChange={({ target }) => setUsername(target.value)}
          autoComplete="username"
          required
        />
      </FormField>

      <FormField>
        <FormLabel htmlFor="login-password">Password</FormLabel>
        <FormInput
          id="login-password"
          name="password"
          type="password"
          value={password}
          onChange={({ target }) => setPassword(target.value)}
          autoComplete="current-password"
          required
        />
      </FormField>

      <PrimaryButton type="submit">Log in</PrimaryButton>
    </FormLayout>
  </FormCard>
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
            <Link to="/add">create new blog</Link>{' '}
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

                <BlogForm
                  createBlog={handleCreateBlog}
                  cancel={() => navigate('/')}
                />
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

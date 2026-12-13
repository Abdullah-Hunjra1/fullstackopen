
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





const BlogListContainer = styled.main`
  width: min(100% - 32px, 900px);
  margin: 36px auto 60px;
`

const PageHeading = styled.h2`
  margin: 0 0 24px;
  color: #292d29;
  font-family: 'Playfair Display', serif;
  font-size: 30px;
  font-weight: 600;
`

const Navigation = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 18px 5%;
  background: #fffefa;
  border-bottom: 1px solid #e5e3da;

  @media (max-width: 600px) {
    align-items: flex-start;
    flex-direction: column;
    gap: 14px;
  }
`

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 24px;
`

const NavLink = styled(Link)`
  color: #454b44;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  transition: color 150ms ease;

  &:hover {
    color: #315b40;
  }
`

const NavAccount = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  color: #686d65;
  font-size: 13px;

  strong {
    color: #292d29;
    font-weight: 600;
  }
`

const NavButton = styled.button`
  padding: 8px 15px;
  color: #315b40;
  background: transparent;
  border: 1px solid #315b40;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 600;
  transition: background 150ms ease, color 150ms ease;

  &:hover {
    color: #fff;
    background: #315b40;
  }
`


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
    <FormHeading>Log in to application</FormHeading>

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

      <PrimaryButton type="submit">login</PrimaryButton>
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

      <Navigation>
        <NavLinks>
          <NavLink to="/">Blogs</NavLink>

          {user && (
            <NavLink to="/add">Create new blog</NavLink>
          )}
        </NavLinks>

        <NavAccount>
          {user ? (
            <>
              <span>
                <strong>{user.name}</strong> logged in
              </span>
              <NavButton onClick={handleLogout}>
                Logout
              </NavButton>
            </>
          ) : (
            <NavLink to="/login">Login</NavLink>
          )}
        </NavAccount>
      </Navigation>


      <Notification
        message={notification}
        type={notificationType}
      />

      <Routes>
        <Route
          path="/"

          element={
            <BlogListContainer>
              <PageHeading>Blogs</PageHeading>

              {sortedBlogs.map(blog => (
                <Blog
                  key={blog.id}
                  blog={blog}
                  onLike={handleLike}
                  onDelete={handleDelete}
                  currentUser={user}
                />
              ))}
            </BlogListContainer>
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

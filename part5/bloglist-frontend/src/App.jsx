import { useState, useEffect } from 'react'
import {
  Link,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from 'react-router-dom'
import styled from 'styled-components'

import Blog from './components/Blog'
import BlogDetails from './components/BlogDetails'
import BlogForm from './components/BlogForm'
import Notification from './components/Notification'
import blogService from './services/blogs'
import loginService from './services/login'

const AppShell = styled.div`
  min-height: 100vh;
  display: flex;
  background: #f5f6f2;
`

const Sidebar = styled.aside`
  width: 252px;
  min-height: 100vh;
  flex: 0 0 252px;
  display: flex;
  flex-direction: column;
  padding: 30px 18px 22px;
  background: #fff;
  border-right: 1px solid #e7ebe4;

  @media (max-width: 760px) {
    width: 100%;
    min-height: auto;
    flex: none;
    padding: 16px 20px;
    border-right: 0;
    border-bottom: 1px solid #e7ebe4;
  }
`

const Brand = styled(Link)`
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 0 10px;
  color: #202720;
  text-decoration: none;
`

const BrandMark = styled.span`
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  color: #fff;
  background: #315b43;
  border-radius: 11px;
  font-family: 'Manrope', sans-serif;
  font-size: 19px;
  font-weight: 800;
`

const BrandName = styled.span`
  font-family: 'Manrope', sans-serif;
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -0.8px;
`

const SidebarLabel = styled.p`
  margin: 42px 12px 12px;
  color: #9aa198;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.3px;
  text-transform: uppercase;

  @media (max-width: 760px) { display: none; }
`

const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 0;

  @media (max-width: 760px) {
    flex-direction: row;
    flex-wrap: wrap;
    margin-top: 15px;
  }
`

const NavItem = styled(Link)`
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;
  padding: 0 13px;
  color: ${({ $active }) => $active ? '#315b43' : '#687168'};
  background: ${({ $active }) => $active ? '#edf3ed' : 'transparent'};
  border-radius: 9px;
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
  transition: background 150ms ease, color 150ms ease;

  &:hover { color: #315b43; background: #f2f5f0; }
`

const NavGlyph = styled.span`
  width: 20px;
  text-align: center;
  font-size: 16px;
  line-height: 1;
`

const SidebarBottom = styled.div`
  margin-top: auto;
  padding: 18px 10px 0;

  @media (max-width: 760px) { display: none; }
`

const SidebarNote = styled.div`
  padding: 16px;
  background: #f5f6f2;
  border: 1px solid #e9ede6;
  border-radius: 12px;
  color: #687168;
  font-size: 11px;
  line-height: 1.6;

  strong {
    display: block;
    margin-bottom: 5px;
    color: #283329;
    font-size: 12px;
  }
`

const MainArea = styled.div`
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
`

const Topbar = styled.header`
  min-height: 76px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 0 42px;
  background: rgba(255, 255, 255, 0.82);
  border-bottom: 1px solid #e7ebe4;

  @media (max-width: 900px) { padding: 0 24px; }
  @media (max-width: 560px) {
    min-height: 64px;
    padding: 0 18px;
  }
`

const Breadcrumb = styled.div`
  color: #899188;
  font-size: 12px;
  font-weight: 500;

  strong { color: #354136; font-weight: 700; }
`

const AccountArea = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  color: #737d73;
  font-size: 12px;

  strong { color: #29352b; font-weight: 700; }
`

const Avatar = styled.span`
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  color: #315b43;
  background: #eaf0e8;
  border-radius: 50%;
  font-size: 12px;
  font-weight: 800;
`

const LogoutButton = styled.button`
  padding: 8px 12px;
  color: #586458;
  background: #fff;
  border: 1px solid #e1e7df;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 700;
  transition: all 150ms ease;

  &:hover { color: #315b43; border-color: #b8c8b7; background: #f7faf6; }
`

const Content = styled.main`
  width: min(100%, 1180px);
  margin: 0 auto;
  padding: 42px 42px 64px;

  @media (max-width: 900px) { padding: 32px 24px 48px; }
  @media (max-width: 560px) { padding: 26px 16px 40px; }
`

const PageIntro = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 30px;

  @media (max-width: 560px) {
    align-items: flex-start;
    flex-direction: column;
    margin-bottom: 22px;
  }
`

const Eyebrow = styled.p`
  margin: 0 0 8px;
  color: #7b897b;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.5px;
  text-transform: uppercase;
`

const PageHeading = styled.h1`
  margin: 0;
  color: #202920;
  font-family: 'Manrope', sans-serif;
  font-size: clamp(27px, 3vw, 36px);
  font-weight: 800;
  letter-spacing: -1.5px;
  line-height: 1.15;
`

const PageDescription = styled.p`
  margin: 9px 0 0;
  color: #7b847a;
  font-size: 13px;
  line-height: 1.6;
`

const PrimaryLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 42px;
  padding: 0 16px;
  color: #fff;
  background: #315b43;
  border: 1px solid #315b43;
  border-radius: 8px;
  text-decoration: none;
  font-size: 12px;
  font-weight: 700;
  transition: background 150ms ease, transform 150ms ease;

  &:hover { background: #244632; transform: translateY(-1px); }
`

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 28px;

  @media (max-width: 620px) { grid-template-columns: 1fr; }
`

const StatCard = styled.div`
  padding: 18px 20px;
  background: #fff;
  border: 1px solid #e7ebe4;
  border-radius: 11px;
`

const StatLabel = styled.p`
  margin: 0 0 9px;
  color: #859084;
  font-size: 11px;
  font-weight: 600;
`

const StatValue = styled.p`
  margin: 0;
  color: #263329;
  font-family: 'Manrope', sans-serif;
  font-size: 25px;
  font-weight: 800;
  letter-spacing: -0.8px;
`

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 0 0 13px;

  h2 {
    margin: 0;
    color: #344035;
    font-family: 'Manrope', sans-serif;
    font-size: 15px;
    font-weight: 800;
    letter-spacing: -0.3px;
  }

  span { color: #8a9389; font-size: 11px; }
`

const BlogList = styled.div`
  display: grid;
  gap: 12px;
`

const EmptyState = styled.div`
  padding: 46px 24px;
  text-align: center;
  background: #fff;
  border: 1px dashed #d8e0d5;
  border-radius: 12px;

  strong {
    display: block;
    margin-bottom: 7px;
    color: #354236;
    font-family: 'Manrope', sans-serif;
    font-size: 15px;
  }

  p { margin: 0; color: #859084; font-size: 12px; line-height: 1.6; }
`

const LoginWrap = styled.div`
  width: min(100%, 480px);
  margin: 48px auto;
`

const LoginCard = styled.section`
  padding: 34px;
  background: #fff;
  border: 1px solid #e6ebe3;
  border-radius: 15px;
  box-shadow: 0 14px 40px rgba(37, 54, 39, 0.055);

  @media (max-width: 480px) { padding: 25px 20px; }
`

const LoginHeading = styled.h1`
  margin: 0;
  color: #253127;
  font-family: 'Manrope', sans-serif;
  font-size: 25px;
  font-weight: 800;
  letter-spacing: -0.8px;
`

const LoginCopy = styled.p`
  margin: 9px 0 25px;
  color: #7d887d;
  font-size: 12px;
  line-height: 1.6;
`

const LoginForm = styled.form`
  display: grid;
  gap: 17px;
`

const Field = styled.label`
  display: grid;
  gap: 7px;
  color: #586458;
  font-size: 11px;
  font-weight: 700;
`

const Input = styled.input`
  width: 100%;
  height: 45px;
  padding: 0 13px;
  color: #263329;
  background: #fbfcfa;
  border: 1px solid #dfe6dc;
  border-radius: 8px;
  outline: none;
  font-size: 13px;
  transition: border 150ms ease, box-shadow 150ms ease;

  &:focus {
    border-color: #6d9273;
    box-shadow: 0 0 0 3px rgba(49, 91, 67, 0.1);
    background: #fff;
  }
`

const LoginButton = styled.button`
  height: 46px;
  margin-top: 3px;
  color: #fff;
  background: #315b43;
  border: 1px solid #315b43;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 800;
  transition: background 150ms ease;

  &:hover { background: #244632; }
`

const LoginPanel = ({
  username,
  password,
  setUsername,
  setPassword,
  handleLogin,
}) => (
  <LoginWrap>
    <LoginCard>
      <Eyebrow>Welcome back</Eyebrow>
      <LoginHeading>Log in to application</LoginHeading>
      <LoginCopy>Sign in to manage your reading space and saved blogs.</LoginCopy>
      <LoginForm onSubmit={handleLogin}>
        <Field>
          Username
          <Input
            name="username"
            value={username}
            onChange={({ target }) => setUsername(target.value)}
            autoComplete="username"
            required
          />
        </Field>
        <Field>
          Password
          <Input
            name="password"
            type="password"
            value={password}
            onChange={({ target }) => setPassword(target.value)}
            autoComplete="current-password"
            required
          />
        </Field>
        <LoginButton type="submit">login</LoginButton>
      </LoginForm>
    </LoginCard>
  </LoginWrap>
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
  const location = useLocation()

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBloglistUser')
    if (loggedUserJSON) {
      try {
        setUser(JSON.parse(loggedUserJSON))
      } catch {
        window.localStorage.removeItem('loggedBloglistUser')
      }
    }
  }, [])

  useEffect(() => {
    blogService.getAll()
      .then(result => {
        setBlogs(result)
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
    window.setTimeout(() => setNotification(null), 5000)
  }

  const handleLogin = async (event) => {
    event.preventDefault()
    try {
      const loggedInUser = await loginService.login({ username, password })
      window.localStorage.setItem('loggedBloglistUser', JSON.stringify(loggedInUser))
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
      setBlogs(current => current.concat(createdBlog))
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
      const updatedBlog = await blogService.update(blog.id, updatedBlogData)
      setBlogs(current => current.map(item => item.id === blog.id ? updatedBlog : item))
    } catch (error) {
      console.log('Updating blog failed', error)
      showNotification('Updating likes failed', 'error')
    }
  }

  const handleDelete = async (blog) => {
    if (!user) return
    const confirmDelete = window.confirm(`Remove blog "${blog.title}" by ${blog.author}?`)
    if (!confirmDelete) return
    try {
      await blogService.remove(blog.id, user.token)
      setBlogs(current => current.filter(item => item.id !== blog.id))
      showNotification(`Blog "${blog.title}" removed`, 'success')
      navigate('/')
    } catch {
      showNotification('Deleting blog failed', 'error')
    }
  }

  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes)
  const isLoginPage = location.pathname === '/login'
  const activeName = location.pathname === '/add' ? 'Create blog' : location.pathname.startsWith('/blogs/') ? 'Blog details' : isLoginPage ? 'Sign in' : 'Overview'
  const initials = user?.name
    ? user.name.split(' ').map(part => part[0]).join('').slice(0, 2).toUpperCase()
    : ''

  return (
    <AppShell>
      <Sidebar>
        <Brand to="/">
          <BrandMark>n</BrandMark>
          <BrandName>noted.</BrandName>
        </Brand>
        <SidebarLabel>Workspace</SidebarLabel>
        <Nav aria-label="Main navigation">
          <NavItem to="/" $active={location.pathname === '/'}>
            <NavGlyph>▦</NavGlyph>
            Blogs
          </NavItem>
          {user && (
            <NavItem to="/add" $active={location.pathname === '/add'}>
              <NavGlyph>＋</NavGlyph>
              create new blog
            </NavItem>
          )}
        </Nav>
        <SidebarBottom>
          <SidebarNote>
            <strong>Your space for ideas.</strong>
            Keep thoughtful reads, useful links and inspiration together.
          </SidebarNote>
        </SidebarBottom>
      </Sidebar>

      <MainArea>
        <Topbar>
          <Breadcrumb>Workspace <span aria-hidden="true">/</span> <strong>{activeName}</strong></Breadcrumb>
          <AccountArea>
            {user ? (
              <>
                <Avatar aria-hidden="true">{initials}</Avatar>
                <span><strong>{user.name}</strong> logged in</span>
                <LogoutButton type="button" onClick={handleLogout}>Logout</LogoutButton>
              </>
            ) : (
              <NavItem to="/login" $active={isLoginPage}>Login</NavItem>
            )}
          </AccountArea>
        </Topbar>

        <Notification message={notification} type={notificationType} />

        <Routes>
          <Route
            path="/"
            element={
              <Content>
                <PageIntro>
                  <div>
                    <Eyebrow>Your personal library</Eyebrow>
                    <PageHeading>Good reads, all in one place.</PageHeading>
                    <PageDescription>Discover, collect and revisit the blogs worth your time.</PageDescription>
                  </div>
                  {user && <PrimaryLink to="/add"><span aria-hidden="true">＋</span> Add a blog</PrimaryLink>}
                </PageIntro>

                <StatsGrid>
                  <StatCard>
                    <StatLabel>Total blogs</StatLabel>
                    <StatValue>{blogs.length}</StatValue>
                  </StatCard>
                  <StatCard>
                    <StatLabel>Total likes</StatLabel>
                    <StatValue>{blogs.reduce((total, blog) => total + (blog.likes || 0), 0)}</StatValue>
                  </StatCard>
                  <StatCard>
                    <StatLabel>Reading space</StatLabel>
                    <StatValue>{user ? 'Personal' : 'Explore'}</StatValue>
                  </StatCard>
                </StatsGrid>

                <SectionHeader>
                  <h2>Latest from the community</h2>
                  <span>{blogs.length} {blogs.length === 1 ? 'entry' : 'entries'}</span>
                </SectionHeader>

                <BlogList>
                  {sortedBlogs.map(blog => (
                    <Blog
                      key={blog.id}
                      blog={blog}
                      onLike={handleLike}
                      onDelete={handleDelete}
                      currentUser={user}
                    />
                  ))}
                  {blogsLoaded && blogs.length === 0 && (
                    <EmptyState>
                      <strong>Your reading space is ready.</strong>
                      <p>No blogs have been added yet. Sign in to add the first one.</p>
                    </EmptyState>
                  )}
                  {!blogsLoaded && <EmptyState><strong>Loading your library…</strong><p>Gathering the latest blog entries.</p></EmptyState>}
                </BlogList>
              </Content>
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
                <Content>
                  <PageIntro>
                    <div>
                      <Eyebrow>Expand your library</Eyebrow>
                      <PageHeading>Add something worth reading.</PageHeading>
                      <PageDescription>Save a useful article, a personal blog or a resource to revisit.</PageDescription>
                    </div>
                  </PageIntro>
                  <BlogForm
                    createBlog={handleCreateBlog}
                    cancel={() => navigate('/')}
                  />
                </Content>
              ) : <Navigate to="/login" replace />
            }
          />

          <Route
            path="/login"
            element={
              user ? <Navigate to="/" replace /> : (
                <Content>
                  <LoginPanel
                    username={username}
                    password={password}
                    setUsername={setUsername}
                    setPassword={setPassword}
                    handleLogin={handleLogin}
                  />
                </Content>
              )
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MainArea>
    </AppShell>
  )
}

export default App

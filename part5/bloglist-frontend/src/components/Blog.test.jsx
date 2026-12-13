
/* eslint-disable no-undef */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { vi } from 'vitest'

import Blog from './Blog'
import BlogForm from './BlogForm'

const blog = {
  id: '123',
  title: 'React Testing',
  author: 'Abdullah',
  url: 'https://example.com',
  likes: 5,
  user: {
    name: 'Abdullah',
    username: 'abdullah',
  },
}

const loggedInUser = {
  name: 'Abdullah',
  username: 'abdullah',
}

const anotherUser = {
  name: 'Other User',
  username: 'otheruser',
}

const renderBlog = (props = {}) => {
  return render(
    <MemoryRouter>
      <Blog
        blog={blog}
        onLike={vi.fn()}
        onDelete={vi.fn()}
        {...props}
      />
    </MemoryRouter>
  )
}

test('renders blog title and author, but not URL or likes by default', () => {
  renderBlog()

  expect(
    screen.getByRole('link', { name: 'React Testing' })
  ).toBeInTheDocument()

  expect(screen.getByText('Abdullah')).toBeInTheDocument()

  expect(
    screen.queryByText('https://example.com')
  ).not.toBeInTheDocument()

  expect(
    screen.queryByText('likes 5')
  ).not.toBeInTheDocument()
})

test('shows blog details and likes to unauthenticated users without buttons', async () => {
  const user = userEvent.setup()

  renderBlog()

  await user.click(screen.getByText('view'))

  expect(screen.getByText('https://example.com')).toBeInTheDocument()
  expect(screen.getByText('likes 5')).toBeInTheDocument()
  expect(screen.getAllByText('Abdullah')).toHaveLength(2)

  expect(screen.queryByText('like')).not.toBeInTheDocument()
  expect(screen.queryByText('remove')).not.toBeInTheDocument()
})

test('shows like button but not remove button to logged-in non-owner', async () => {
  const user = userEvent.setup()

  renderBlog({
    currentUser: anotherUser,
  })

  await user.click(screen.getByText('view'))

  expect(screen.getByText('https://example.com')).toBeInTheDocument()
  expect(screen.getByText('likes 5')).toBeInTheDocument()

  expect(screen.getByText('like')).toBeInTheDocument()
  expect(screen.queryByText('remove')).not.toBeInTheDocument()
})

test('shows like and remove buttons to the blog creator', async () => {
  const user = userEvent.setup()

  renderBlog({
    currentUser: loggedInUser,
  })

  await user.click(screen.getByText('view'))

  expect(screen.getByText('like')).toBeInTheDocument()
  expect(screen.getByText('remove')).toBeInTheDocument()
})

test('calls event handler twice when like button is clicked twice', async () => {
  const onLike = vi.fn()
  const user = userEvent.setup()

  renderBlog({
    currentUser: anotherUser,
    onLike,
  })

  await user.click(screen.getByText('view'))

  const likeButton = screen.getByText('like')

  await user.click(likeButton)
  await user.click(likeButton)

  expect(onLike).toHaveBeenCalledTimes(2)
})

test('calls createBlog handler with correct details when a new blog is created', async () => {
  const createBlog = vi.fn().mockResolvedValue(true)
  const user = userEvent.setup()

  render(<BlogForm createBlog={createBlog} cancel={() => {}} />)

  const inputs = screen.getAllByRole('textbox')

  await user.type(inputs[0], 'React Testing')
  await user.type(inputs[1], 'Abdullah')
  await user.type(inputs[2], 'https://example.com')

  await user.click(screen.getByText('create'))

  expect(createBlog).toHaveBeenCalledWith({
    title: 'React Testing',
    author: 'Abdullah',
    url: 'https://example.com',
  })
})

/* eslint-disable no-undef */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import Blog from './Blog'


test('renders blog title and author, but not URL or likes by default', () => {
  const blog = {
    title: 'React Testing',
    author: 'Abdullah',
    url: 'https://example.com',
    likes: 5,
    user: {
      name: 'Abdullah',
      username: 'abdullah',
    },
  }

  render(<Blog blog={blog} />)

  const title = screen.getByText('React Testing Abdullah')
  expect(title).toBeInTheDocument()

  expect(screen.queryByText('https://example.com')).not.toBeInTheDocument()
  expect(screen.queryByText('likes 5')).not.toBeInTheDocument()
})



test('renders URL and likes when view button is clicked', async () => {
  const blog = {
    title: 'React Testing',
    author: 'Abdullah',
    url: 'https://example.com',
    likes: 5,
    user: {
      name: 'Abdullah',
      username: 'abdullah',
    },
  }

  const user = userEvent.setup()

  render(<Blog blog={blog} />)

  const viewButton = screen.getByText('view')
  await user.click(viewButton)

  expect(screen.getByText('https://example.com')).toBeInTheDocument()
  expect(screen.getByText('likes 5')).toBeInTheDocument()
})



test('calls event handler twice when like button is clicked twice', async () => {
  const blog = {
    title: 'React Testing',
    author: 'Abdullah',
    url: 'https://example.com',
    likes: 5,
    user: {
      name: 'Abdullah',
      username: 'abdullah',
    },
  }

  const mockHandler = vi.fn()
  const user = userEvent.setup()

  render(<Blog blog={blog} onLike={mockHandler} />)

  await user.click(screen.getByText('view'))

  const likeButton = screen.getByText('like')

  await user.click(likeButton)
  await user.click(likeButton)

  expect(mockHandler).toHaveBeenCalledTimes(2)
})


import { render, screen } from '@testing-library/react'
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

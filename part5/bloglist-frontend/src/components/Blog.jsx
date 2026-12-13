
import { useState } from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

const BlogCard = styled.article`
  padding: 18px 20px;
  margin-bottom: 12px;
  background: #fffefa;
  border: 1px solid #e5e3da;
  border-radius: 6px;
  transition: border-color 150ms ease;

  &:hover {
    border-color: #bdcbbd;
  }
`

const BlogSummary = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
`

const BlogTitle = styled(Link)`
  color: #292d29;
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;

  &:hover {
    color: #315b40;
  }
`

const Author = styled.span`
  color: #777b73;
  font-size: 14px;
`

const Details = styled.div`
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid #ecebe5;
  color: #555b53;
  font-size: 14px;
  line-height: 1.7;

  p {
    margin: 8px 0;
    overflow-wrap: anywhere;
  }

  a {
    color: #315b40;
  }
`

const ActionButton = styled.button`
  padding: 7px 13px;
  color: ${({ $primary }) => $primary ? '#fff' : '#315b40'};
  background: ${({ $primary }) => $primary ? '#315b40' : 'transparent'};
  border: 1px solid #315b40;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 600;

  &:hover {
    color: #fff;
    background: #254832;
  }
`

const Blog = ({ blog, onLike, onDelete, currentUser }) => {
  const [showDetails, setShowDetails] = useState(false)

  const isOwner = blog.user?.username === currentUser?.username

  return (
    <BlogCard className="blog">
      <BlogSummary className="blog-summary">
        <BlogTitle to={`/blogs/${blog.id}`}>
          {blog.title}
        </BlogTitle>

        <Author>{blog.author}</Author>

        <ActionButton
          type="button"
          onClick={() => setShowDetails(!showDetails)}
        >
          {showDetails ? 'hide' : 'view'}
        </ActionButton>
      </BlogSummary>

      {showDetails && (
        <Details className="blog-details">
          <p>
            <a href={blog.url} target="_blank" rel="noreferrer">
              {blog.url}
            </a>
          </p>

          <p>
            likes {blog.likes}{' '}
            {currentUser && (
              <ActionButton
                type="button"
                $primary
                onClick={() => onLike(blog)}
              >
                like
              </ActionButton>
            )}
          </p>

          <p>
            Added by: <span>{blog.user?.name}</span>
          </p>

          {isOwner && (
            <ActionButton
              type="button"
              onClick={() => onDelete(blog)}
            >
              remove
            </ActionButton>
          )}
        </Details>
      )}
    </BlogCard>
  )
}

export default Blog

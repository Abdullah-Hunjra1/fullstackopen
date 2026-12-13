import { useState } from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

const BlogCard = styled.article`
  padding: 20px 22px;
  background: #fff;
  border: 1px solid #e6ebe3;
  border-radius: 12px;
  transition: border-color 160ms ease, box-shadow 160ms ease, transform 160ms ease;

  &:hover {
    border-color: #cbd8c9;
    box-shadow: 0 8px 24px rgba(35, 54, 38, 0.045);
    transform: translateY(-1px);
  }

  @media (max-width: 520px) { padding: 17px; }
`

const BlogSummary = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;

  @media (max-width: 520px) { flex-wrap: wrap; }
`

const BlogTitle = styled(Link)`
  min-width: 0;
  color: #273329;
  text-decoration: none;
  font-family: 'Manrope', sans-serif;
  font-size: 14px;
  font-weight: 800;
  letter-spacing: -0.2px;
  overflow-wrap: anywhere;

  &:hover { color: #315b43; }
`

const Author = styled.span`
  color: #8a9489;
  font-size: 11px;
  white-space: nowrap;

  &::before { content: '·'; margin-right: 10px; color: #c1c9bf; }
`

const ViewButton = styled.button`
  flex: 0 0 auto;
  margin-left: auto;
  padding: 7px 12px;
  color: #315b43;
  background: #f4f7f2;
  border: 1px solid #e3eae0;
  border-radius: 7px;
  font-size: 11px;
  font-weight: 800;

  &:hover { background: #eaf1e8; border-color: #d2dfcf; }
`

const Details = styled.div`
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid #edf0eb;
  color: #737f73;
  font-size: 12px;
  line-height: 1.8;

  p { margin: 8px 0; overflow-wrap: anywhere; }
  a { color: #315b43; text-decoration-thickness: 1px; text-underline-offset: 3px; }
`

const DetailActions = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 9px;
  margin-top: 12px;
`

const ActionButton = styled.button`
  min-height: 32px;
  padding: 0 12px;
  color: ${({ $danger, $primary }) => $danger ? '#a14d45' : $primary ? '#fff' : '#526252'};
  background: ${({ $danger, $primary }) => $primary ? '#315b43' : $danger ? '#fff8f7' : '#fff'};
  border: 1px solid ${({ $danger, $primary }) => $primary ? '#315b43' : $danger ? '#f0d9d5' : '#e1e8df'};
  border-radius: 7px;
  font-size: 11px;
  font-weight: 800;

  &:hover {
    color: ${({ $danger }) => $danger ? '#fff' : '#fff'};
    background: ${({ $danger }) => $danger ? '#a14d45' : '#244632'};
    border-color: ${({ $danger }) => $danger ? '#a14d45' : '#244632'};
  }
`

const Blog = ({ blog, onLike, onDelete, currentUser }) => {
  const [showDetails, setShowDetails] = useState(false)
  const isOwner = blog.user?.username === currentUser?.username

  return (
    <BlogCard className="blog">
      <BlogSummary className="blog-summary">
        <BlogTitle to={`/blogs/${blog.id}`}>{blog.title}</BlogTitle>
        <Author>{blog.author}</Author>
        <ViewButton type="button" onClick={() => setShowDetails(!showDetails)}>
          {showDetails ? 'hide' : 'view'}
        </ViewButton>
      </BlogSummary>

      {showDetails && (
        <Details className="blog-details">
          <p><a href={blog.url} target="_blank" rel="noreferrer">{blog.url}</a></p>
          <p>likes {blog.likes}</p>
          <p>Added by: <span>{blog.user?.name}</span></p>
          <DetailActions>
            {currentUser && <ActionButton type="button" $primary onClick={() => onLike(blog)}>like</ActionButton>}
            {isOwner && <ActionButton type="button" $danger onClick={() => onDelete(blog)}>remove</ActionButton>}
          </DetailActions>
        </Details>
      )}
    </BlogCard>
  )
}

export default Blog

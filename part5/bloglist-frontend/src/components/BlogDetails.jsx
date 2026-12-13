
import { useParams } from 'react-router-dom'
import styled from 'styled-components'

const DetailsCard = styled.article`
  width: min(100% - 32px, 760px);
  margin: 36px auto;
  padding: 30px;
  background: #fffefa;
  border: 1px solid #e5e3da;
  border-radius: 6px;

  @media (max-width: 500px) {
    padding: 20px;
  }
`

const BlogHeading = styled.h2`
  margin: 0 0 24px;
  color: #292d29;
  font-family: 'Playfair Display', serif;
  font-size: 30px;
  font-weight: 600;
  overflow-wrap: anywhere;
`

const DetailLine = styled.p`
  margin: 14px 0;
  color: #555b53;
  font-size: 14px;
  line-height: 1.7;
  overflow-wrap: anywhere;

  strong {
    color: #292d29;
    font-weight: 600;
  }

  a {
    color: #315b40;
  }
`

const ActionRow = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 26px;
`

const ActionButton = styled.button`
  padding: 10px 18px;
  color: ${({ $danger }) => $danger ? '#9b3932' : '#fff'};
  background: ${({ $danger }) => $danger ? 'transparent' : '#315b40'};
  border: 1px solid ${({ $danger }) => $danger ? '#b94a40' : '#315b40'};
  border-radius: 4px;
  font-size: 13px;
  font-weight: 600;

  &:hover {
    color: #fff;
    background: ${({ $danger }) => $danger ? '#9b3932' : '#254832'};
  }
`

const BlogDetails = ({ blogs, blogsLoaded, currentUser, onLike, onDelete }) => {
  const { id } = useParams()
  const blog = blogs.find(b => b.id === id)

  if (!blog) {
    return (
      <DetailsCard>
        <p>{blogsLoaded ? 'Blog not found' : 'Loading blog...'}</p>
      </DetailsCard>
    )
  }

  const isOwner = blog.user?.username === currentUser?.username

  return (
    <DetailsCard className="blog-details">
      <BlogHeading>{blog.title}</BlogHeading>

      <DetailLine>
        <strong>Author:</strong> {blog.author}
      </DetailLine>

      <DetailLine>
        <strong>URL:</strong>{' '}
        <a href={blog.url} target="_blank" rel="noreferrer">
          {blog.url}
        </a>
      </DetailLine>

      <DetailLine>
        <strong>Likes:</strong> {blog.likes}
      </DetailLine>

      <DetailLine>
        <strong>Added by:</strong> {blog.user?.name}
      </DetailLine>

      {currentUser && (
        <ActionRow>
          <ActionButton onClick={() => onLike(blog)}>
            Like
          </ActionButton>

          {isOwner && (
            <ActionButton
              $danger
              onClick={() => onDelete(blog)}
            >
              Remove
            </ActionButton>
          )}
        </ActionRow>
      )}
    </DetailsCard>
  )
}

export default BlogDetails

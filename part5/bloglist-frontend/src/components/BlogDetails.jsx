import { Link, useParams } from 'react-router-dom'
import styled from 'styled-components'

const DetailsPage = styled.main`
  width: min(100% - 48px, 820px);
  margin: 42px auto 64px;

  @media (max-width: 560px) { width: min(100% - 32px, 820px); margin-top: 28px; }
`

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 18px;
  color: #748174;
  text-decoration: none;
  font-size: 11px;
  font-weight: 700;

  &:hover { color: #315b43; }
`

const DetailsCard = styled.article`
  padding: 34px;
  background: #fff;
  border: 1px solid #e6ebe3;
  border-radius: 14px;
  box-shadow: 0 10px 30px rgba(37, 54, 39, 0.035);

  @media (max-width: 560px) { padding: 22px 18px; }
`

const Eyebrow = styled.p`
  margin: 0 0 10px;
  color: #7d8b7c;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.4px;
  text-transform: uppercase;
`

const BlogHeading = styled.h1`
  margin: 0 0 25px;
  color: #263329;
  font-family: 'Manrope', sans-serif;
  font-size: clamp(25px, 4vw, 35px);
  font-weight: 800;
  letter-spacing: -1.2px;
  line-height: 1.2;
  overflow-wrap: anywhere;
`

const DetailLine = styled.p`
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin: 0;
  padding: 15px 0;
  color: #59665a;
  border-top: 1px solid #edf0eb;
  font-size: 12px;
  line-height: 1.7;
  overflow-wrap: anywhere;

  strong {
    color: #899488;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.7px;
    text-transform: uppercase;
  }

  a { color: #315b43; text-underline-offset: 3px; }
`

const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 24px;
`

const ActionButton = styled.button`
  min-height: 39px;
  padding: 0 16px;
  color: ${({ $danger }) => $danger ? '#a14d45' : '#fff'};
  background: ${({ $danger }) => $danger ? '#fff8f7' : '#315b43'};
  border: 1px solid ${({ $danger }) => $danger ? '#f0d9d5' : '#315b43'};
  border-radius: 8px;
  font-size: 11px;
  font-weight: 800;

  &:hover {
    color: #fff;
    background: ${({ $danger }) => $danger ? '#a14d45' : '#244632'};
    border-color: ${({ $danger }) => $danger ? '#a14d45' : '#244632'};
  }
`

const MessageCard = styled.div`
  padding: 28px;
  color: #748174;
  background: #fff;
  border: 1px solid #e6ebe3;
  border-radius: 12px;
  font-size: 13px;
`

const BlogDetails = ({ blogs, blogsLoaded, currentUser, onLike, onDelete }) => {
  const { id } = useParams()
  const blog = blogs.find(item => item.id === id)

  if (!blog) {
    return (
      <DetailsPage>
        <BackLink to="/">← Back to blogs</BackLink>
        <MessageCard>{blogsLoaded ? 'Blog not found' : 'Loading blog...'}</MessageCard>
      </DetailsPage>
    )
  }

  const isOwner = blog.user?.username === currentUser?.username

  return (
    <DetailsPage>
      <BackLink to="/">← Back to blogs</BackLink>
      <DetailsCard className="blog-details">
        <Eyebrow>Blog entry</Eyebrow>
        <BlogHeading>{blog.title}</BlogHeading>
        <DetailLine><strong>Author</strong>{blog.author}</DetailLine>
        <DetailLine>
          <strong>Website</strong>
          <a href={blog.url} target="_blank" rel="noreferrer">{blog.url}</a>
        </DetailLine>
        <DetailLine><strong>Likes</strong>{blog.likes}</DetailLine>
        <DetailLine><strong>Added by</strong>{blog.user?.name}</DetailLine>
        {currentUser && (
          <ActionRow>
            <ActionButton onClick={() => onLike(blog)}>Like this blog</ActionButton>
            {isOwner && <ActionButton $danger onClick={() => onDelete(blog)}>Remove blog</ActionButton>}
          </ActionRow>
        )}
      </DetailsCard>
    </DetailsPage>
  )
}

export default BlogDetails

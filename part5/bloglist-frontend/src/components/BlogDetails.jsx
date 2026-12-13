
import { useParams } from 'react-router-dom'

const BlogDetails = ({ blogs, blogsLoaded, currentUser, onLike, onDelete }) => {
  const { id } = useParams()
  const blog = blogs.find(b => b.id === id)

  if (!blog) {
    return <p>{blogsLoaded ? 'Blog not found' : 'Loading blog...'}</p>
  }

  const isOwner = blog.user?.username === currentUser?.username

  return (
    <div className="blog-details">
      <h2>{blog.title}</h2>

      <p>Author: {blog.author}</p>
      <p>
        URL: <a href={blog.url}>{blog.url}</a>
      </p>
      <p>Likes: {blog.likes}</p>
      <p>Added by: {blog.user?.name}</p>

      {currentUser && (
        <button onClick={() => onLike(blog)}>like</button>
      )}

      {isOwner && (
        <button onClick={() => onDelete(blog)}>remove</button>
      )}
    </div>
  )
}

export default BlogDetails

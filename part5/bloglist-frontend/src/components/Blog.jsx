
import { useState } from 'react'
import { Link } from 'react-router-dom'

const Blog = ({ blog, onLike, onDelete, currentUser }) => {
  const [showDetails, setShowDetails] = useState(false)

  const blogStyle = {
    padding: 10,
    border: '1px solid black',
    marginBottom: 5,
  }

  const isOwner = blog.user?.username === currentUser?.username

  return (
    <div className="blog" style={blogStyle}>
      <div className="blog-summary">
        <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>{' '}
        {blog.author}

        <button onClick={() => setShowDetails(!showDetails)}>
          {showDetails ? 'hide' : 'view'}
        </button>
      </div>

      {showDetails && (
        <div className="blog-details">
          <p>{blog.url}</p>
          <p>
            likes {blog.likes}
            {currentUser && (
              <button onClick={() => onLike(blog)}>like</button>
            )}
          </p>
          <p>{blog.user?.name}</p>

          {isOwner && (
            <button onClick={() => onDelete(blog)}>remove</button>
          )}
        </div>
      )}
    </div>
  )
}

export default Blog

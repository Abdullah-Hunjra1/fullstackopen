import { useState } from 'react'

const Blog = ({ blog, onLike, onDelete, currentUser }) => {
  const [showDetails, setShowDetails] = useState(false)

  const blogStyle = {
    padding: 10,
    border: '1px solid black',
    marginBottom: 5,
  }

  const isOwner = blog.user?.username === currentUser.username

  return (
    <div style={blogStyle}>
      <div>
        {blog.title} {blog.author}

        <button onClick={() => setShowDetails(!showDetails)}>
          {showDetails ? 'hide' : 'view'}
        </button>
      </div>

      {showDetails && (
        <div>
          <p>{blog.url}</p>

          <p>
            likes {blog.likes}
            <button onClick={() => onLike(blog)}>like</button>
          </p>

          <p>{blog.user?.name}</p>

          {isOwner && (
            <button onClick={() => onDelete(blog)}>
              remove
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default Blog
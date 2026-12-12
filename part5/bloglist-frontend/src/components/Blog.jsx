import { useState } from 'react'

const Blog = ({ blog, onLike }) => {
  const [showDetails, setShowDetails] = useState(false)

  const blogStyle = {
    padding: 10,
    border: '1px solid black',
    marginBottom: 5,
  }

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
        </div>
      )}
    </div>
  )
}

export default Blog
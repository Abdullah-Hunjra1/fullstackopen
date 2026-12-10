
const dummy = (blogs) => {
  return 1
}

const totalLikes = (blogs) => {
  return blogs.reduce((sum, blog) => sum + blog.likes, 0)
}


const favoriteBlog = (blogs) => {
  return blogs.reduce((favorite, blog) => {
    return blog.likes > favorite.likes ? blog : favorite
  })
}


const mostBlogs = (blogs) => {
  const authorCounts = blogs.reduce((result, blog) => {
    result[blog.author] = (result[blog.author] || 0) + 1
    return result
  }, {})

  const [author, count] = Object.entries(authorCounts)
    .reduce((most, current) => current[1] > most[1] ? current : most)

  return {
    author,
    blogs: count,
  }
}

const mostLikes = (blogs) => {
  const authorLikes = blogs.reduce((result, blog) => {
    result[blog.author] = (result[blog.author] || 0) + blog.likes
    return result
  }, {})

  const [author, likes] = Object.entries(authorLikes)
    .reduce((most, current) => current[1] > most[1] ? current : most)

  return {
    author,
    likes,
  }
}

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
  mostLikes
}



const { test, describe } = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list_helper')

test('dummy returns one', () => {
  const blogs = []

  const result = listHelper.dummy(blogs)
  assert.strictEqual(result, 1)
})

describe('total likes', () => {
  const listWithOneBlog = [
    {
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://example.com',
      likes: 5,
    },
  ]

  const listWithMultipleBlogs = [
    {
      title: 'First blog',
      author: 'Author One',
      url: 'https://example.com/1',
      likes: 5,
    },
    {
      title: 'Second blog',
      author: 'Author Two',
      url: 'https://example.com/2',
      likes: 10,
    },
  ]

  test('when list has only one blog, equals the likes of that', () => {
    const result = listHelper.totalLikes(listWithOneBlog)
    assert.strictEqual(result, 5)
  })

  test('when list has multiple blogs, equals the sum of likes', () => {
    const result = listHelper.totalLikes(listWithMultipleBlogs)
    assert.strictEqual(result, 15)
  })

  test('when list is empty, equals zero', () => {
    const result = listHelper.totalLikes([])
    assert.strictEqual(result, 0)
  })
})


describe('favorite blog', () => {
  const blogs = [
    {
      title: 'First blog',
      author: 'Author One',
      url: 'https://example.com/1',
      likes: 5,
    },
    {
      title: 'Second blog',
      author: 'Author Two',
      url: 'https://example.com/2',
      likes: 10,
    },
    {
      title: 'Third blog',
      author: 'Author Three',
      url: 'https://example.com/3',
      likes: 7,
    },
  ]

  test('returns the blog with the most likes', () => {
    const result = listHelper.favoriteBlog(blogs)

    assert.deepStrictEqual(result, blogs[1])
  })
})


describe('most blogs', () => {
  const blogs = [
    {
      title: 'First blog',
      author: 'Robert C. Martin',
      url: 'https://example.com/1',
      likes: 5,
    },
    {
      title: 'Second blog',
      author: 'Robert C. Martin',
      url: 'https://example.com/2',
      likes: 10,
    },
    {
      title: 'Third blog',
      author: 'Edsger W. Dijkstra',
      url: 'https://example.com/3',
      likes: 7,
    },
    {
      title: 'Fourth blog',
      author: 'Robert C. Martin',
      url: 'https://example.com/4',
      likes: 3,
    },
  ]

  test('returns the author with the most blogs', () => {
    const result = listHelper.mostBlogs(blogs)

    assert.deepStrictEqual(result, {
      author: 'Robert C. Martin',
      blogs: 3,
    })
  })
})

describe('most likes', () => {
  const blogs = [
    {
      title: 'First blog',
      author: 'Robert C. Martin',
      url: 'https://example.com/1',
      likes: 5,
    },
    {
      title: 'Second blog',
      author: 'Edsger W. Dijkstra',
      url: 'https://example.com/2',
      likes: 10,
    },
    {
      title: 'Third blog',
      author: 'Edsger W. Dijkstra',
      url: 'https://example.com/3',
      likes: 7,
    },
    {
      title: 'Fourth blog',
      author: 'Robert C. Martin',
      url: 'https://example.com/4',
      likes: 3,
    },
  ]

  test('returns the author with the most likes', () => {
    const result = listHelper.mostLikes(blogs)

    assert.deepStrictEqual(result, {
      author: 'Edsger W. Dijkstra',
      likes: 17,
    })
  })
})
require('dotenv').config()

const MONGODB_URL =
  process.env.NODE_ENV === 'test'
    ? process.env.TEST_MONGODB_URL
    : process.env.MONGODB_URL

const JWT_SECRET = process.env.JWT_SECRET

module.exports = {
  MONGODB_URL,
  JWT_SECRET,
}
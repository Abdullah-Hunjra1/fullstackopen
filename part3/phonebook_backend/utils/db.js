const mongoose = require('mongoose')
const { MONGODB_URL } = require('./config')

mongoose.connect(MONGODB_URL)
  .then(() => {
    console.log('Connected to MongoDB')
  })
  .catch(error => {
    console.log('Error connecting to MongoDB:', error.message)
  })

module.exports = mongoose
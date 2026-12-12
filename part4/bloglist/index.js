const app = require('./app')
const config = require('./utils/config')
const mongoose = require('mongoose')

const PORT = 3003

const start = async () => {
  try {
    await mongoose.connect(config.MONGODB_URL)
    console.log('Connected to MongoDB')

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Error connecting to MongoDB:', error.message)
    process.exit(1)
  }
}

start()
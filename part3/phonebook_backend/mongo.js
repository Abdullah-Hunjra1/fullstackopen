// mongodb+srv://<db_username>:UZb4rrWJOkry54Fs@cluster22.gbiyumd.mongodb.net/

// 4X4eqoctTCiF856n


const mongoose = require('mongoose')

const password = process.argv[2]

const username = 'hafizabd804_db_user'
const clusterAddress = 'cluster22.gbiyumd.mongodb.net'

const url = `mongodb+srv://${username}:${encodeURIComponent(password)}@${clusterAddress}/phonebook?retryWrites=true&w=majority`

const personSchema = new mongoose.Schema({
  name: String,
  number: String
})

const Person = mongoose.model('Person', personSchema)

const main = async () => {
  try {
    await mongoose.connect(url)

    if (process.argv.length === 3) {
      const persons = await Person.find({})

      console.log('phonebook:')

      persons.forEach(person => {
        console.log(`${person.name} ${person.number}`)
      })
    } else if (process.argv.length === 5) {
      const name = process.argv[3]
      const number = process.argv[4]

      const person = new Person({
        name,
        number
      })

      await person.save()

      console.log(`added ${name} number ${number} to phonebook`)
    } else {
      console.log('Usage:')
      console.log('node mongo.js password')
      console.log('node mongo.js password name number')
    }
  } catch (error) {
    console.error('Error:', error.message)
  } finally {
    await mongoose.connection.close()
  }
}

main()

import mongoose from 'mongoose'

const connectDB = async () => {
  mongoose.connection.on('connected', () => {
    console.log('Database Connected')
  })

  try {
    // dbName keeps the database name separate from the connection string
    await mongoose.connect(process.env.MONGODB_URI, { dbName: 'imagify' })
  } catch (error) {
    console.error('Database connection failed: ' + error.message)
    console.error('Check MONGODB_URI in server/.env')
    process.exit(1)
  }
}

export default connectDB

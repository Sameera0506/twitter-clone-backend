const express = require('express')
const connectDB = require('./config/db')

const app = express()
app.use(express.json())

// ✅ Health check route (for browser)
app.get('/', (req, res) => {
  res.send('API is running successfully')
})

// ✅ Start server after DB connection
const startServer = async () => {
  try {
    const db = await connectDB()

    // ✅ Routes
    app.use('/', require('./routes/authRoutes')(db))
    app.use('/', require('./routes/userRoutes')(db))
    app.use('/', require('./routes/tweetRoutes')(db))

    const PORT = 3000

    app.listen(PORT, () => {
      console.log(`Server Running at http://localhost:${PORT}/`)
    })
  } catch (error) {
    console.log('Error connecting to DB:', error.message)
    process.exit(1)
  }
}

startServer()

module.exports = app

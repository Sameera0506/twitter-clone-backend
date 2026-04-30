const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

require('dotenv').config()
const JWT_SECRET = process.env.JWT_SECRET

const registerUser = async (req, res, db) => {
  const {username, password, name, gender} = req.body

  try {
    const user = await db.get(`SELECT * FROM user WHERE username = ?`, username)

    if (user) {
      return res.status(400).send('User already exists')
    }

    if (password.length < 6) {
      return res.status(400).send('Password is too short')
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    await db.run(
      `INSERT INTO user (username, password, name, gender)
       VALUES (?, ?, ?, ?)`,
      username,
      hashedPassword,
      name,
      gender,
    )

    return res.send('User created successfully')
  } catch (error) {
    console.log(error.message)
    return res.status(500).send('Server Error')
  }
}

const loginUser = async (req, res, db) => {
  const {username, password} = req.body

  try {
    const user = await db.get(`SELECT * FROM user WHERE username = ?`, username)

    if (!user) {
      return res.status(400).send('Invalid user')
    }

    const isValid = await bcrypt.compare(password, user.password)

    if (!isValid) {
      return res.status(400).send('Invalid password')
    }

    const payload = {userId: user.user_id}
    const token = jwt.sign(payload, JWT_SECRET)

    return res.send({jwtToken: token})
  } catch (error) {
    console.log(error.message)
    return res.status(500).send('Server Error')
  }
}

module.exports = {registerUser, loginUser}

const jwt = require('jsonwebtoken')

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization']

  if (!authHeader) {
    return res.status(401).send('Invalid JWT Token')
  }

  const token = authHeader.split(' ')[1]

  jwt.verify(token, 'MY_SECRET_TOKEN', (err, payload) => {
    if (err) {
      return res.status(401).send('Invalid JWT Token')
    }
    req.userId = payload.userId
    next()
  })
}

module.exports = authenticateToken

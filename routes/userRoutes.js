const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const {
  getFeed,
  getFollowing,
  getFollowers,
} = require('../controllers/userController')

module.exports = db => {
  router.get('/user/tweets/feed', auth, (req, res) => getFeed(req, res, db))
  router.get('/user/following', auth, (req, res) => getFollowing(req, res, db))
  router.get('/user/followers', auth, (req, res) => getFollowers(req, res, db))
  return router
}

const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const ctrl = require('../controllers/tweetController')

module.exports = db => {
  router.get('/tweets/:tweetId', auth, (req, res) =>
    ctrl.getTweetDetails(req, res, db),
  )

  router.get('/tweets/:tweetId/likes', auth, (req, res) =>
    ctrl.getLikes(req, res, db),
  )

  router.get('/tweets/:tweetId/replies', auth, (req, res) =>
    ctrl.getReplies(req, res, db),
  )

  router.get('/user/tweets', auth, (req, res) =>
    ctrl.getUserTweets(req, res, db),
  )

  router.post('/user/tweets', auth, (req, res) =>
    ctrl.createTweet(req, res, db),
  )

  router.delete('/tweets/:tweetId', auth, (req, res) =>
    ctrl.deleteTweet(req, res, db),
  )

  return router
}

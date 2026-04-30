// API 6: Get Tweet Details
const getTweetDetails = async (req, res, db) => {
  const { tweetId } = req.params;
  const userId = req.userId;

  try {
    const tweet = await db.get(
      `SELECT t.*
       FROM tweet t
       JOIN follower f
       ON t.user_id = f.following_user_id
       WHERE f.follower_user_id = ?
       AND t.tweet_id = ?`,
      userId,
      tweetId
    );

    if (!tweet) {
      return res.status(401).send("Invalid Request");
    }

    const likes = await db.get(
      `SELECT COUNT(*) AS count FROM like WHERE tweet_id = ?`,
      tweetId
    );

    const replies = await db.get(
      `SELECT COUNT(*) AS count FROM reply WHERE tweet_id = ?`,
      tweetId
    );

    return res.send({
      tweet: tweet.tweet,
      likes: likes.count,
      replies: replies.count,
      dateTime: tweet.date_time,
    });

  } catch (error) {
    console.log(error.message);
    return res.status(500).send("Server Error");
  }
};


// API 7: Get Likes
const getLikes = async (req, res, db) => {
  const { tweetId } = req.params;
  const userId = req.userId;

  try {
    const tweet = await db.get(
      `SELECT t.tweet_id
       FROM tweet t
       JOIN follower f
       ON t.user_id = f.following_user_id
       WHERE f.follower_user_id = ?
       AND t.tweet_id = ?`,
      userId,
      tweetId
    );

    if (!tweet) {
      return res.status(401).send("Invalid Request");
    }

    const likesData = await db.all(
      `SELECT u.username
       FROM like l
       JOIN user u
       ON l.user_id = u.user_id
       WHERE l.tweet_id = ?`,
      tweetId
    );

    return res.send({
      likes: likesData.map((each) => each.username),
    });

  } catch (error) {
    console.log(error.message);
    return res.status(500).send("Server Error");
  }
};


// API 8: Get Replies
const getReplies = async (req, res, db) => {
  const { tweetId } = req.params;
  const userId = req.userId;

  try {
    const tweet = await db.get(
      `SELECT t.tweet_id
       FROM tweet t
       JOIN follower f
       ON t.user_id = f.following_user_id
       WHERE f.follower_user_id = ?
       AND t.tweet_id = ?`,
      userId,
      tweetId
    );

    if (!tweet) {
      return res.status(401).send("Invalid Request");
    }

    const repliesData = await db.all(
      `SELECT u.name, r.reply
       FROM reply r
       JOIN user u
       ON r.user_id = u.user_id
       WHERE r.tweet_id = ?`,
      tweetId
    );

    return res.send({
      replies: repliesData,
    });

  } catch (error) {
    console.log(error.message);
    return res.status(500).send("Server Error");
  }
};


// API 9: Get User Tweets
const getUserTweets = async (req, res, db) => {
  const { userId } = req;

  try {
    const tweets = await db.all(
      `
      SELECT t.tweet,
      COUNT(DISTINCT l.like_id) AS likes,
      COUNT(DISTINCT r.reply_id) AS replies,
      t.date_time AS dateTime
      FROM tweet t
      LEFT JOIN like l ON t.tweet_id = l.tweet_id
      LEFT JOIN reply r ON t.tweet_id = r.tweet_id
      WHERE t.user_id = ?
      GROUP BY t.tweet_id
      `,
      userId
    );

    return res.send(tweets);

  } catch (error) {
    console.log(error.message);
    return res.status(500).send("Server Error");
  }
};


// API 10: Create Tweet
const createTweet = async (req, res, db) => {
  const { userId } = req;
  const { tweet } = req.body;

  try {
    await db.run(
      `
      INSERT INTO tweet (tweet, user_id, date_time)
      VALUES (?, ?, datetime('now'))
      `,
      tweet,
      userId
    );

    return res.send("Created a Tweet");

  } catch (error) {
    console.log(error.message);
    return res.status(500).send("Server Error");
  }
};


// API 11: Delete Tweet
const deleteTweet = async (req, res, db) => {
  const { userId } = req;
  const { tweetId } = req.params;

  try {
    const tweet = await db.get(
      `SELECT * FROM tweet WHERE tweet_id = ?`,
      tweetId
    );

    if (!tweet || tweet.user_id !== userId) {
      return res.status(401).send("Invalid Request");
    }

    await db.run(
      `DELETE FROM tweet WHERE tweet_id = ?`,
      tweetId
    );

    return res.send("Tweet Removed");

  } catch (error) {
    console.log(error.message);
    return res.status(500).send("Server Error");
  }
};


module.exports = {
  getTweetDetails,
  getLikes,
  getReplies,
  getUserTweets,
  createTweet,
  deleteTweet,
};
const getFeed = async (req, res, db) => {
  const { userId } = req;

  try {
    const tweets = await db.all(
      `
      SELECT u.username, t.tweet, t.date_time AS dateTime
      FROM follower f
      JOIN tweet t ON f.following_user_id = t.user_id
      JOIN user u ON u.user_id = t.user_id
      WHERE f.follower_user_id = ?
      ORDER BY t.date_time DESC
      LIMIT 4
      `,
      userId
    );

    return res.send(tweets);

  } catch (error) {
    console.log(error.message);
    return res.status(500).send("Server Error");
  }
};


const getFollowing = async (req, res, db) => {
  const { userId } = req;

  try {
    const data = await db.all(
      `
      SELECT u.name
      FROM follower f
      JOIN user u ON u.user_id = f.following_user_id
      WHERE f.follower_user_id = ?
      `,
      userId
    );

    return res.send(data);

  } catch (error) {
    console.log(error.message);
    return res.status(500).send("Server Error");
  }
};


const getFollowers = async (req, res, db) => {
  const { userId } = req;

  try {
    const data = await db.all(
      `
      SELECT u.name
      FROM follower f
      JOIN user u ON u.user_id = f.follower_user_id
      WHERE f.following_user_id = ?
      `,
      userId
    );

    return res.send(data);

  } catch (error) {
    console.log(error.message);
    return res.status(500).send("Server Error");
  }
};

module.exports = { getFeed, getFollowing, getFollowers };
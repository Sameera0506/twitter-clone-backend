# 🐦 Twitter Clone Backend API

A full-stack backend project that simulates core Twitter functionalities like user authentication, tweets, followers, likes, and replies using Node.js and Express.

---

## 🚀 Features

- User Registration & Login
- JWT-based Authentication
- Create, Delete, and View Tweets
- Follow/Followers system
- Like and Reply to Tweets
- Secure password hashing using bcrypt
- RESTful API design

---

## 🛠 Tech Stack

- Node.js
- Express.js
- SQLite
- JSON Web Token (JWT)
- bcrypt

---

## 📂 Project Structure
project/
│
├── controllers/
├── routes/
├── middleware/
├── db/
├── app.js
├── package.json
├── .env


---

## ⚙️ Installation & Setup

1. Clone the repository:

```bash
git clone https://github.com/Sameera0506/twitter-clone-backend.git
cd twitter-clone-backend

Install dependencies:


npm install


Create .env file:


JWT_SECRET=MY_SECRET_TOKENPORT=3000


Run the server:


node app.js

🔐 Authentication
All protected APIs require JWT token:
Authorization: Bearer <your_token>

📌 API Endpoints
🔹 Auth APIs


POST /register/


POST /login/



🔹 User APIs


GET /user/tweets/feed/


GET /user/following/


GET /user/followers/



🔹 Tweet APIs


GET /tweets/:tweetId/


GET /tweets/:tweetId/likes/


GET /tweets/:tweetId/replies/


GET /user/tweets/


POST /user/tweets/


DELETE /tweets/:tweetId/



🧪 Testing
Use tools like Postman to test APIs.

🌐 Deployment
Deployed using cloud platforms like Render.









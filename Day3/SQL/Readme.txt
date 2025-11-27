1. Project Description : ELM
A training platform wants a backend system that allows:
• Students to register
• Instructors to create courses
• Students to enroll in courses
• Students to view their enrolled courses
• Managers to approve or reject enrollments
• Filtering enrollments using query parameters

Your job is to design backend APIs using:
• Express.js
• Sequelize ORM
• MySQL
• Middleware (logging → validation → token auth → route)
• Advanced routing (route params, query)
• Transactions for enrollment approval workflow
Role-based auth requirement:
Manager must use token "manager-token-123" for approving enrollments.


| Package          | Purpose                         |
| ---------------- | ------------------------------- |
|   express        | API framework                   |
|   sequelize      | ORM to interact with MySQL      |
|   mysql2         | MySQL connector                 |
|   dotenv         | Load env variables              |
|   cors           | Enable CORS                     |
|   helmet         | Security headers                |
|   jsonwebtoken   | Token-based auth                |
|   bcryptjs       | Password hashing                |
|   winston        | Logger for middleware           |
|   nodemon        | Auto-restart during development |
 

npm init -y

npm install express sequelize mysql2 dotenv cors helmet jsonwebtoken 
bcryptjs winston nodemon

npm install --save-dev nodemon

{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6Im1hbmFnZXIiLCJyb2xlIjoibWFuYWdlciIsImlhdCI6MTc2NDE1NTgzOSwiZXhwIjoxNzY0MTU5NDM5fQ.kSP8wUAD61USbJdvVJ5A63_9TC31xDDjsZy0EwpC4Nk"
}
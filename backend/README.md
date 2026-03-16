# PromptSX Backend

Backend API for PromptSX - AI Prompt Sharing Platform

## Features

- User Authentication (Register, Login)
- Create, Read, Update, Delete Prompts
- Like/Unlike Prompts
- Comments on Prompts
- User Profiles
- Trending Prompts
- Search & Filter Prompts by Category
- Comments with Likes

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL Database
- **Mongoose** - MongoDB ODM
- **JWT** - Token-based authentication
- **Bcryptjs** - Password hashing
- **Joi** - Data validation

## Installation

### Prerequisites
- Node.js (v14+)
- MongoDB (local or cloud)

### Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Setup Environment Variables**
   Create a `.env` file in the root directory:
   ```
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/promptsx
   JWT_SECRET=your_secret_key_here
   JWT_EXPIRE=7d
   CORS_ORIGIN=http://localhost:5173
   ```

3. **Start the Server**
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)

### Prompts
- `GET /api/prompts` - Get all prompts (with filtering & search)
- `GET /api/prompts/trending` - Get trending prompts
- `GET /api/prompts/:id` - Get prompt by ID
- `POST /api/prompts` - Create a new prompt (requires auth)
- `PUT /api/prompts/:id` - Update prompt (requires auth & ownership)
- `DELETE /api/prompts/:id` - Delete prompt (requires auth & ownership)
- `POST /api/prompts/:id/like` - Like/Unlike prompt (requires auth)

### Comments
- `GET /api/prompts/:promptId/comments` - Get comments for a prompt
- `POST /api/prompts/:promptId/comments` - Create comment (requires auth)
- `DELETE /api/prompts/:promptId/comments/:commentId` - Delete comment (requires auth & ownership)
- `POST /api/prompts/:promptId/comments/:commentId/like` - Like comment (requires auth)

### Users
- `GET /api/users/:userId` - Get user profile
- `PUT /api/users/profile` - Update user profile (requires auth)
- `GET /api/users/:userId/prompts` - Get user's prompts

## Request Examples

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create Prompt
```bash
curl -X POST http://localhost:5000/api/prompts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "My Awesome Prompt",
    "description": "This is a test prompt",
    "content": "Act as a senior developer...",
    "tags": ["React", "Coding"],
    "category": "Coding"
  }'
```

## Database Schema

### User
- username (string, unique, required)
- email (string, unique, required)
- password (string, required, hashed)
- bio (string, optional)
- avatar (string, optional)
- followersCount (number)
- followingCount (number)
- createdAt, updatedAt

### Prompt
- title (string, required)
- description (string, required)
- content (string, required)
- tags (array of strings)
- category (enum: Coding, Design, Marketing, Writing, SEO, Other)
- author (ref: User)
- likes (array of User refs)
- likeCount (number)
- usageCount (number)
- isPublished (boolean)
- createdAt, updatedAt

### Comment
- text (string, required)
- author (ref: User)
- prompt (ref: Prompt)
- likes (array of User refs)
- likeCount (number)
- createdAt, updatedAt

## Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests

## Contributing

Feel free to submit issues and contribute to this project.

## License

ISC

\# Hashnode Blog
A developer blogging platform built with the MERN stack. Users can
register, write posts in Markdown with a live preview, save drafts,
publish, tag posts, and browse a public feed.

## Live Demo
- Frontend: https://hashnode-blog-swart.vercel.app
- Backend API: https://hashnode-api-q1bx.onrender.com
> The backend runs on Render's free tier, which sleeps when idle. The
first request after a quiet period can take 30 to 60 seconds.

## Features
- Register, login and logout with JWT authentication
- Passwords hashed with bcrypt
- Create, edit, publish, unpublish and delete posts
- Markdown editor with live preview and syntax-highlighted code blocks
- Draft and published states (drafts are never public)
- Tags, a tags page with post counts, and filtering by tag
- Search posts by title
- Public author profiles and a settings page (name, bio, avatar,
password)
- Server-side ownership checks: only the author can edit or delete a post
- Protected routes on the frontend

## Tech Stack
- **Frontend:** React, Vite, React Router, Axios, react-markdown, react-
syntax-highlighter
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB Atlas
- **Auth:** JSON Web Tokens, bcryptjs
- **Deployment:** Vercel (frontend), Render (backend)

## Project Structure

hashnode/
├── client/
│ ├── src/
│ │ ├── api/ Axios instance with auth interceptor
│ │ ├── context/ AuthContext (user, token, login, logout)
│ │ ├── hooks/ useAuth
│ │ ├── components/ layout, post, editor and shared components
│ │ └── pages/ Feed, PostDetail, Tags, TagPage, Login,
Register,
│ │ Dashboard, PostEditor, Profile, ProfileSettings
│ └── vercel.json SPA rewrite so page refresh works
└── server/
├── config/ database connection
├── models/ User, Post, Tag
├── controllers/ auth, post, tag, user logic
├── routes/ route definitions
├── middleware/ auth (protect) and error handling
└── utils/ token generation, slug and tag helpers

## Running Locally
Requirements: Node.js 18 or newer, and a MongoDB database (local or
Atlas).
1. Clone the repository
```bash
git clone https://github.com/sarvaiyarenish/hashnode-blog.git
cd hashnode-blog
```
2. Set up the backend
```bash
cd server
cp .env.example .env # then fill in your values
npm install
npm run dev
```
3. Set up the frontend (in a second terminal)
```bash
cd client
cp .env.example .env
npm install
npm run dev
```
4. Open http://localhost:5173
### Environment Variables
**server/.env**
| Variable | Description |
| --- | --- |
| `PORT` | Server port (default 5000) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Long random string used to sign tokens |
| `CLIENT_URL` | Frontend URL allowed by CORS (no trailing slash) |
**client/.env**
| Variable | Description |
| --- | --- |
| `VITE_API_URL` | Backend API base URL, for example
`http://localhost:5000/api` |
## API Endpoints
### Auth
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Public | Create an account |
| POST | `/api/auth/login` | Public | Log in and receive a token |
| GET | `/api/auth/me` | Private | Get the current user |

\### Posts
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/api/posts?search=&tag=` | Public | Published posts, with
optional search and tag filter |
| GET | `/api/posts/:slug` | Public | One published post |
| GET | `/api/posts/mine` | Private | Current user's drafts and published
posts |
| GET | `/api/posts/edit/:id` | Owner | Load a post for editing |
| POST | `/api/posts` | Private | Create a post |
| PUT | `/api/posts/:id` | Owner | Update a post |
| DELETE | `/api/posts/:id` | Owner | Delete a post |
### Tags
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/api/tags` | Public | Tags with published post counts |
| GET | `/api/tags/:slug/posts` | Public | Published posts under a tag |
### Users
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/api/users/:id` | Public | Public profile and published posts |
| PUT | `/api/users/me` | Private | Update name, bio and avatar |
| PUT | `/api/users/me/password` | Private | Change password |
## Security Notes
- Passwords are hashed with bcrypt and never returned in API responses.
- Protected routes verify the JWT on every request.
- Ownership is checked on the server, so changing the UI cannot bypass
it.
- Draft posts are filtered out of every public endpoint.
- Markdown is rendered without raw HTML, so script tags in a post are
shown as text instead of running.
- Secrets live in environment variables and `.env` files are git-ignored.
## Screenshots
Dashboard [Screenshots\dashboard.png]
Tags [Screenshots\Tags.png]
Setting [Screenshots\setting.png]
Home page [Screenshots\homepage.png]
Login & Register [Screenshots\login.png] 
                  [Screenshots\register.png]


*\## What I Learned*

I learned a lot like in thunder client I face many problem for like put get command and in deployment I face problem to like mongodb but I ask ai for help it get solved and my project was running smoothly I have great experience from this project

\## Author
Renish Sarvaiya


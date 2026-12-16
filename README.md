# NOTE-BOOK AI

NOTE-BOOK AI is a full-stack note-taking application built with the MERN stack, with AI-powered functionality to make working with notes more efficient.

The application allows users to create and manage their personal notes through a simple interface. It also integrates Google's Gemini API to generate summaries of note content, helping users understand and review information more quickly.

The project focuses on combining everyday note management with practical AI capabilities while maintaining a structured backend, secure authentication, and a responsive frontend.

## Features

### Authentication and User Management
- User registration and login.
- JWT-based authentication.
- Protected routes for authenticated users.
- User profile management.
- Logout functionality.
- Password hashing using bcrypt.

### Note Management
- Create new notes with a title and content.
- View saved notes.
- Edit existing notes.
- Delete notes.
- Manage personal notes through an authenticated account.

### AI-Powered Summarization
- Generate summaries from existing note content.
- Integrate Google's Gemini API for AI-powered text processing.
- Reduce lengthy content into more manageable summaries.
- Dedicated rate limiting for AI summarization requests to control API usage.

### User Interface
- Responsive interface built with React and Tailwind CSS.
- Dark-themed application design.
- Component-based frontend architecture.
- Client-side routing.
- API communication through Axios.

## Technology Stack

### Frontend
- React 19
- Vite
- Tailwind CSS 4
- React Router DOM
- Axios
- Lucide React
- Three.js

### Backend
- Node.js
- Express.js 5
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Google GenAI SDK
- Express Rate Limit
- Helmet
- CORS
- Cookie Parser
- dotenv

## Project Architecture

The application follows a client-server architecture.

- **Frontend:** Handles the user interface, routing, authentication state, and communication with backend APIs.
- **Backend:** Handles authentication, note operations, authorization, validation, and AI-related requests.
- **Database:** MongoDB stores user accounts and notes.
- **AI Service:** Google's Gemini API processes note content and generates summaries.

## Project Structure

```text
notebookai/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env
│   ├── .gitignore
│   ├── index.html
│   └── package.json
│
└── README.md
```

## Getting Started

Follow these instructions to run NOTE-BOOK AI locally.

### Prerequisites

Make sure you have the following installed:

- Node.js (LTS recommended)
- npm
- MongoDB Atlas account or a local MongoDB instance
- Google Gemini API key
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/devakashmore/notebookai.git
```

Navigate into the project:

```bash
cd notebookai
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the backend directory.

Add the following environment variables:

```env
PORT=8000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

GEMINI_API_KEY=your_gemini_api_key

FRONTEND_URL=http://localhost:5173
```

Replace the placeholder values with your actual credentials.

Start the backend development server:

```bash
npm run dev
```

The backend server will run on:

```text
http://localhost:8000
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:8000
```

Start the frontend development server:

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## API Overview

The backend exposes REST API endpoints for authentication, note management, and AI-powered operations.

### Authentication

Base route:

```text
/api/v1/auth
```

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/register` | Create a new account | Public |
| POST | `/login` | Authenticate a user | Public |
| GET | `/profile` | Get authenticated user details | Protected |
| POST | `/logout` | Log out the user | Protected |

### Notes

The notes module handles the main CRUD operations:

| Operation | Description |
|---|---|
| Create Note | Create a new note |
| Get Notes | Retrieve the user's notes |
| Get Single Note | Retrieve a particular note |
| Update Note | Modify an existing note |
| Delete Note | Remove a note |

### AI Summarization

The AI module handles note summarization using Google's Gemini API.

| Operation | Description |
|---|---|
| Summarize Note | Generate an AI-powered summary of note content |

AI summarization has a dedicated rate limiter to restrict requests to 5 requests per minute.

*Note: The notes and AI endpoint paths are intentionally not listed here. Refer to the backend route files for the exact registered URLs.*

## Security and Backend Practices

The backend includes several security and reliability measures:

- Password hashing with bcryptjs.
- JWT-based authentication.
- Protected API routes using authentication middleware.
- Helmet for HTTP security headers.
- CORS configuration.
- Express rate limiting.
- Request body size restrictions.
- Environment variables for sensitive credentials.
- Separate rate limiting for AI summarization.

## Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign and verify JWTs |
| `GEMINI_API_KEY` | Google Gemini API key |
| `FRONTEND_URL` | Frontend origin allowed by the backend |
| `VITE_API_URL` | Backend base URL used by the frontend |

Never commit `.env` files, API keys, database credentials, or JWT secrets to version control.

## Available Scripts

### Backend

| Command | Description |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start development server with Nodemon |
| `npm start` | Start production server |

### Frontend

| Command | Description |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start Vite development server |
| `npm run build` | Build the production frontend |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Development Goals

NOTE-BOOK AI is an evolving project. The goal is to build a practical application that combines note management with useful AI features.

Some areas for future improvements include:

- Rich text editing.
- Note search and filtering.
- Categories and tags.
- Pinning and archiving notes.
- Improved AI summarization options.
- AI-powered note organization.
- Better loading and error states.
- Deployment and production optimization.

## Contributing

Contributions, suggestions, and feedback are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Test your implementation.
5. Submit a pull request with a clear description of your changes.

## Author

**Akash More**

- GitHub: [@devakashmore](https://github.com/devakashmore)
- Project Repository: [NOTE-BOOK AI](https://github.com/devakashmore/notebookai)

## License

This project is currently available for learning and development purposes. A formal open-source license can be added to the repository separately.

---

Built with React, Node.js, MongoDB, Express, and Google Gemini.

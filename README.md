# Template Application

A full-stack template application with passwordless authentication using MongoDB, Node.js, React, and Tailwind CSS.

## Tech Stack

- **Database**: MongoDB (using native driver)
- **Backend**: Node.js, Express, JWT, Nodemailer, Winston
- **Frontend**: React, Vite, Tailwind CSS
- **Authentication**: Passwordless with magic links
- **Development**: Nodemon, Prettier

## Project Structure

```
/
├── backend/          # Node.js backend
├── frontend/         # React frontend
└── README.md
```

## Features

- ✅ Passwordless authentication with magic links
- ✅ User persistence in MongoDB
- ✅ Error logging from backend to frontend
- ✅ Modern UI with Tailwind CSS
- ✅ Three main pages: Welcome, Login, Hello User
- ✅ SMTP email configuration
- ✅ JWT token authentication
- ✅ Development tools (Nodemon, Prettier)

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (running locally or cloud instance)
- SMTP server access

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp env.example .env
   ```

4. Update `.env` with your configuration:
   - Set your MongoDB connection string
   - Update JWT secret
   - Configure SMTP settings

5. Start the development server:
   ```bash
   npm run dev
   ```

The backend will run on `http://localhost:3000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will run on `http://localhost:5173`

## Usage

1. **Welcome Page** (`/`): Landing page with navigation to login
2. **Login Page** (`/login`): Enter email to receive magic link
3. **Hello User Page** (`/auth/callback`): Authenticated user dashboard

## API Endpoints

- `GET /health` - Health check
- `POST /api/auth/request-login` - Request magic login link
- `GET /api/auth/verify` - Verify JWT token
- `GET /api/logs` - Get error logs (for debugging)

## Environment Variables

### Backend (.env)

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/template-app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
SMTP_HOST=mail.trex.gr
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USERNAME=alexandros@trex.gr
SMTP_PASSWORD=k1m88?T3f
SMTP_FROM=alexandros@trex.gr
```

## Development

### Code Formatting

Both backend and frontend are configured with Prettier:

```bash
# Backend
cd backend && npm run format

# Frontend
cd frontend && npm run format
```

### Logging

- Backend logs are stored in `backend/logs/`
- Error logs are accessible via `/api/logs` endpoint
- Winston is configured for structured logging

## Production Considerations

1. **Security**:
   - Change JWT secret in production
   - Use environment variables for sensitive data
   - Enable HTTPS

2. **Database**:
   - Use MongoDB Atlas or secure MongoDB instance
   - Configure proper indexes

3. **Email**:
   - Use production SMTP service
   - Configure proper email templates

4. **Monitoring**:
   - Set up proper logging aggregation
   - Monitor application health

## License

This template is provided as-is for educational and development purposes.

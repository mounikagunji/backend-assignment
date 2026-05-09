# Task Management API

A scalable REST API with authentication and role-based access control, built with Node.js, Express, Sequelize (PostgreSQL), and JWT.

## Features

- User registration and login with JWT authentication
- Role-based access control (user/admin)
- CRUD operations for tasks
- Input validation and error handling
- API versioning (v1)
- Swagger documentation
- Basic React frontend for testing

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL with Sequelize ORM
- **Authentication**: JWT
- **Validation**: express-validator
- **Documentation**: Swagger
- **Frontend**: React.js

## Setup

### Prerequisites

- Node.js (v14+)
- PostgreSQL
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd backend-assignment
   ```

2. Install backend dependencies:
   ```bash
   npm install
   ```

### Database Setup

1. Install PostgreSQL and create a database named `task_management`.
2. Update the `.env` file with your database credentials.

4. Run database migrations:
   ```bash
   npm run dev  # This will sync the database
   ```

5. Start the backend server:
   ```bash
   npm run dev
   ```

6. For frontend:
   ```bash
   cd frontend
   npm install
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user

### Tasks
- `GET /api/v1/tasks` - Get user's tasks
- `POST /api/v1/tasks` - Create new task
- `PUT /api/v1/tasks/:id` - Update task
- `DELETE /api/v1/tasks/:id` - Delete task

## Documentation

API documentation is available at `http://localhost:5000/api-docs`

## Scalability Notes

- **Microservices**: The API is structured with separate routes and middleware, making it easy to split into microservices.
- **Caching**: Can integrate Redis for caching frequently accessed data.
- **Load Balancing**: Use nginx or AWS ELB for distributing traffic.
- **Database**: PostgreSQL supports horizontal scaling with read replicas.
- **Security**: JWT tokens with expiration, input validation, and CORS enabled.

## Testing

Use the React frontend or tools like Postman to test the APIs.

## Deployment

For production deployment:
- Use environment variables for secrets
- Set up proper database connection pooling
- Implement logging (e.g., Winston)
- Use PM2 for process management
- Consider Docker for containerization
# University Portal - Server

## Project Overview

This is the backend server for the **Tech Hack University Portal**, a comprehensive academic management system built with Node.js, Express.js, and MongoDB. The server provides RESTful API endpoints for managing users, courses, grades, and study materials across three distinct user roles: **Admin**, **Professor**, and **Student**.

## Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js v5.1.0
- **Database**: MongoDB (via Mongoose v8.18.0)
- **Authentication**: JSON Web Tokens (JWT) v9.0.2
- **Password Hashing**: bcryptjs v3.0.2
- **Email Service**: Nodemailer v7.0.6
- **Environment Variables**: dotenv v17.2.1
- **CORS**: cors v2.8.5

## Project Structure

```
server/
├── controllers/          # Business logic handlers
│   ├── admin.controller.js
│   ├── auth.controller.js
│   ├── course.controller.js
│   ├── professor.controller.js
│   └── student.controller.js
├── middleware/           # Custom middleware functions
│   └── auth.middleware.js
├── models/               # MongoDB Mongoose schemas
│   ├── Course.js
│   ├── Grade.js
│   ├── Material.js
│   └── User.js
├── routes/               # API route definitions
│   ├── admin.routes.js
│   ├── auth.routes.js
│   ├── course.routes.js
│   ├── professor.routes.js
│   └── student.routes.js
├── utils/                # Utility functions
│   └── email.js
├── createAdmin.js        # Script to create initial admin user
├── server.js             # Main server entry point
└── package.json          # Dependencies and scripts
```

## Database Models

### User Model (`models/User.js`)
Represents all users in the system (Admin, Professor, Student).

**Schema Fields:**
- `name` (String, required): User's full name
- `email` (String, required, unique): User's email address (lowercase)
- `password` (String, required): Hashed password using bcrypt
- `role` (String, enum: ['admin', 'professor', 'student'], required): User role
- `studentId` (String, unique, sparse): Student ID (only for students)
- `professorId` (String, unique, sparse): Professor ID (only for professors)
- `department` (String): Department affiliation
- `enrolledCourses` (Array of ObjectIds): References to Course documents (for students)
- `resetOTP` (String): OTP for password reset
- `resetOTPExpiry` (Date): OTP expiration timestamp
- `createdAt`, `updatedAt` (Date): Automatic timestamps

**Methods:**
- `comparePassword(candidatePassword)`: Compares plain text password with hashed password
- Pre-save hook: Automatically hashes password before saving

### Course Model (`models/Course.js`)
Represents academic courses.

**Schema Fields:**
- `name` (String, required): Course name
- `code` (String, required, unique): Course code (e.g., "CS101")
- `professor` (ObjectId, ref: 'User', required): Reference to professor teaching the course
- `department` (String, required): Department offering the course
- `credits` (Number, required): Credit hours
- `students` (Array of ObjectIds, ref: 'User'): Enrolled students
- `createdAt`, `updatedAt` (Date): Automatic timestamps

### Grade Model (`models/Grade.js`)
Represents student grades for courses.

**Schema Fields:**
- `student` (ObjectId, ref: 'User', required): Reference to student
- `course` (ObjectId, ref: 'Course', required): Reference to course
- `professor` (ObjectId, ref: 'User', required): Reference to professor
- `grade` (String, required): Letter grade (e.g., "A", "B+")
- `points` (Number, required): Numeric grade points
- `semester` (String, required): Semester identifier
- `createdAt`, `updatedAt` (Date): Automatic timestamps

### Material Model (`models/Material.js`)
Represents study materials uploaded by professors.

**Schema Fields:**
- `title` (String, required): Material title
- `description` (String): Material description
- `course` (ObjectId, ref: 'Course', required): Reference to course
- `professor` (ObjectId, ref: 'User', required): Reference to professor
- `fileUrl` (String): URL to the material file
- `type` (String, enum: ['lecture', 'assignment', 'resource', 'other'], default: 'other'): Material type
- `createdAt`, `updatedAt` (Date): Automatic timestamps

## API Endpoints

### Authentication Routes (`/api/auth`)

#### `POST /api/auth/login`
Authenticates a user and returns a JWT token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "role": "student" | "professor" | "admin"
}
```

**Response:**
```json
{
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "User Name",
    "email": "user@example.com",
    "role": "student"
  }
}
```

#### `POST /api/auth/forgot-password`
Sends an OTP to the user's email for password reset.

**Request Body:**
```json
{
  "email": "user@example.com",
  "role": "student" | "professor" | "admin"
}
```

**Response:**
```json
{
  "message": "OTP sent to your email"
}
```

#### `POST /api/auth/verify-otp`
Verifies the OTP sent to the user's email.

**Request Body:**
```json
{
  "email": "user@example.com",
  "role": "student" | "professor" | "admin",
  "otp": "123456"
}
```

**Response:**
```json
{
  "message": "OTP verified successfully"
}
```

#### `POST /api/auth/reset-password`
Resets the user's password after OTP verification.

**Request Body:**
```json
{
  "email": "user@example.com",
  "role": "student" | "professor" | "admin",
  "otp": "123456",
  "newPassword": "newpassword123"
}
```

**Response:**
```json
{
  "message": "Password reset successfully"
}
```

#### `GET /api/auth/me`
Returns the current authenticated user's information.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "user": {
    "id": "user_id",
    "name": "User Name",
    "email": "user@example.com",
    "role": "student"
  }
}
```

### Admin Routes (`/api/admin`)

**All routes require:** Admin role authentication

#### `GET /api/admin/users`
Retrieves all users (students and professors, excluding admins).

**Response:**
```json
[
  {
    "_id": "user_id",
    "name": "User Name",
    "email": "user@example.com",
    "role": "student",
    "studentId": "STU001",
    "department": "Computer Science"
  }
]
```

#### `POST /api/admin/users`
Creates a new user (professor or student).

**Request Body:**
```json
{
  "name": "User Name",
  "email": "user@example.com",
  "password": "password123",
  "role": "student" | "professor",
  "department": "Computer Science",
  "studentId": "STU001",  // Optional, for students
  "professorId": "PROF001"  // Optional, for professors
}
```

**Response:**
```json
{
  "message": "User created successfully",
  "user": {
    "_id": "user_id",
    "name": "User Name",
    "email": "user@example.com",
    "role": "student"
  }
}
```

#### `PUT /api/admin/users/:id`
Updates an existing user.

**Request Body:**
```json
{
  "name": "Updated Name",
  "email": "updated@example.com",
  "department": "Mathematics",
  "studentId": "STU002"
}
```

**Response:**
```json
{
  "message": "User updated successfully",
  "user": { /* updated user object */ }
}
```

#### `DELETE /api/admin/users/:id`
Deletes a user from the system.

**Response:**
```json
{
  "message": "User deleted successfully"
}
```

#### `GET /api/admin/stats`
Retrieves dashboard statistics.

**Response:**
```json
{
  "totalStudents": 150,
  "totalProfessors": 25,
  "totalCourses": 45
}
```

### Course Routes (`/api/courses`)

**All routes require:** Admin role authentication

#### `POST /api/courses`
Creates a new course (Admin only).

**Request Body:**
```json
{
  "name": "Introduction to Computer Science",
  "code": "CS101",
  "professorId": "professor_id",
  "department": "Computer Science",
  "credits": 3
}
```

**Response:**
```json
{
  "message": "Course created successfully",
  "course": { /* course object */ }
}
```

#### `GET /api/courses`
Retrieves all courses.

**Response:**
```json
[
  {
    "_id": "course_id",
    "name": "Introduction to Computer Science",
    "code": "CS101",
    "professor": {
      "_id": "professor_id",
      "name": "Professor Name"
    },
    "department": "Computer Science",
    "credits": 3
  }
]
```

### Professor Routes (`/api/professor`)

**All routes require:** Professor role authentication

#### `GET /api/professor/courses`
Retrieves all courses taught by the logged-in professor.

**Response:**
```json
[
  {
    "_id": "course_id",
    "name": "Course Name",
    "code": "CS101",
    "students": [
      {
        "_id": "student_id",
        "name": "Student Name",
        "email": "student@example.com",
        "studentId": "STU001"
      }
    ]
  }
]
```

#### `POST /api/professor/grades`
Uploads or updates a grade for a student.

**Request Body:**
```json
{
  "studentId": "student_id",
  "courseId": "course_id",
  "grade": "A",
  "points": 95,
  "semester": "Fall 2024"
}
```

**Response:**
```json
{
  "message": "Grade uploaded successfully",
  "grade": { /* grade object */ }
}
```

#### `GET /api/professor/courses/:courseId/grades`
Retrieves all grades for a specific course.

**Response:**
```json
[
  {
    "_id": "grade_id",
    "student": {
      "_id": "student_id",
      "name": "Student Name",
      "email": "student@example.com",
      "studentId": "STU001"
    },
    "grade": "A",
    "points": 95,
    "semester": "Fall 2024"
  }
]
```

#### `POST /api/professor/materials`
Uploads study material for a course.

**Request Body:**
```json
{
  "title": "Lecture Notes - Week 1",
  "description": "Introduction to algorithms",
  "courseId": "course_id",
  "fileUrl": "https://example.com/file.pdf",
  "type": "lecture"
}
```

**Response:**
```json
{
  "message": "Material uploaded successfully",
  "material": { /* material object */ }
}
```

### Student Routes (`/api/student`)

**All routes require:** Student role authentication

#### `GET /api/student/courses`
Retrieves all courses the logged-in student is enrolled in.

**Response:**
```json
[
  {
    "_id": "course_id",
    "name": "Course Name",
    "code": "CS101",
    "professor": {
      "_id": "professor_id",
      "name": "Professor Name",
      "email": "professor@example.com"
    }
  }
]
```

#### `GET /api/student/grades`
Retrieves all grades for the logged-in student.

**Response:**
```json
[
  {
    "_id": "grade_id",
    "course": {
      "_id": "course_id",
      "name": "Course Name",
      "code": "CS101"
    },
    "professor": {
      "_id": "professor_id",
      "name": "Professor Name"
    },
    "grade": "A",
    "points": 95,
    "semester": "Fall 2024"
  }
]
```

#### `GET /api/student/materials`
Retrieves all study materials for courses the student is enrolled in.

**Response:**
```json
[
  {
    "_id": "material_id",
    "title": "Lecture Notes - Week 1",
    "description": "Introduction to algorithms",
    "course": {
      "_id": "course_id",
      "name": "Course Name",
      "code": "CS101"
    },
    "professor": {
      "_id": "professor_id",
      "name": "Professor Name"
    },
    "fileUrl": "https://example.com/file.pdf",
    "type": "lecture"
  }
]
```

## Authentication & Authorization

### JWT Token Structure
- **Secret**: Stored in `process.env.JWT_SECRET`
- **Expiration**: 7 days
- **Payload**: `{ userId: user._id }`

### Middleware

#### `protectRoute` (`middleware/auth.middleware.js`)
- Verifies JWT token from `Authorization: Bearer <token>` header
- Attaches user object to `req.user`
- Returns 401 if token is missing or invalid

#### `authorize(...roles)` (`middleware/auth.middleware.js`)
- Checks if `req.user.role` is in the allowed roles array
- Returns 403 if user doesn't have required role
- Used in combination with `protectRoute`

### Route Protection Examples
- Admin routes: `router.use(protectRoute, authorize('admin'))`
- Professor routes: `router.use(protectRoute, authorize('professor'))`
- Student routes: `router.use(protectRoute, authorize('student'))`

## Email Service

### Configuration (`utils/email.js`)
Uses Nodemailer with Gmail service.

**Environment Variables Required:**
- `EMAIL_USER`: Gmail address
- `EMAIL_PASS`: Gmail app password

**Function:**
- `sendOTPEmail(email, otp, name)`: Sends password reset OTP email
  - OTP is a 6-digit random number (100000-999999)
  - OTP expires in 5 minutes
  - HTML email template with styled OTP display

## Environment Variables

Create a `.env` file in the server root directory:

```env
MONGODB_URI=mongodb://localhost:27017/university_portal
JWT_SECRET=your_secret_jwt_key_here
PORT=5000
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password
```

## Setup & Installation

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment:**
   - Create `.env` file with required variables
   - Set up MongoDB database (local or cloud)

3. **Create Admin User:**
   ```bash
   node createAdmin.js
   ```
   This script creates the initial admin user for the system.

4. **Start Server:**
   ```bash
   # Development mode (with nodemon)
   npm run dev

   # Production mode
   npm start
   ```

## Scripts

- `npm start`: Runs the server using Node.js
- `npm run dev`: Runs the server using Nodemon (auto-restart on file changes)

## Key Features & Functionalities

### 1. **Multi-Role Authentication System**
   - Three distinct user roles: Admin, Professor, Student
   - JWT-based authentication with 7-day token expiration
   - Role-based access control (RBAC) for all endpoints
   - Password hashing using bcrypt with salt rounds of 10

### 2. **User Management (Admin)**
   - Create, read, update, and delete users
   - View dashboard statistics (total students, professors, courses)
   - Manage user profiles with department and ID assignments
   - Unique email and ID validation

### 3. **Course Management**
   - Admin creates courses with professor assignment
   - Course code uniqueness enforcement
   - Department and credit hour tracking
   - Student enrollment tracking (via Course.students array)

### 4. **Grade Management (Professor)**
   - Upload or update student grades
   - Grade tracking by course and semester
   - View all grades for a specific course
   - Students can view their own grades

### 5. **Study Material Management (Professor)**
   - Upload study materials (lectures, assignments, resources)
   - Material categorization by type
   - Students can access materials for enrolled courses
   - File URL storage for external file hosting

### 6. **Password Reset System**
   - OTP-based password reset via email
   - 6-digit OTP generation
   - 5-minute OTP expiration
   - Secure password reset flow (forgot → verify → reset)

### 7. **Data Relationships**
   - User-Course: Many-to-many (students enrolled in multiple courses)
   - Course-Professor: Many-to-one (one professor per course)
   - Grade-Student-Course: Complex relationship with semester tracking
   - Material-Course-Professor: Materials linked to courses and professors

## Error Handling

All controllers implement try-catch blocks with:
- **400**: Bad request (validation errors, duplicate entries)
- **401**: Unauthorized (invalid credentials, missing/invalid token)
- **403**: Forbidden (insufficient permissions)
- **404**: Not found (user/course not found)
- **500**: Server error (database errors, unexpected errors)

## Security Features

1. **Password Security:**
   - Passwords are hashed using bcrypt before storage
   - Password comparison uses secure bcrypt comparison

2. **JWT Security:**
   - Tokens expire after 7 days
   - Secret key stored in environment variables
   - Token verification on every protected route

3. **Role-Based Access:**
   - Middleware enforces role restrictions
   - Professors can only access their own courses
   - Students can only view their own data

4. **Input Validation:**
   - Mongoose schema validation
   - Unique constraint enforcement
   - Required field validation

## Database Operations

### Common Patterns:
- **Population**: Using `.populate()` to fetch referenced documents
- **Select**: Using `.select('-password')` to exclude sensitive fields
- **Sorting**: Default sorting by creation date (newest first)
- **Filtering**: Role-based filtering (e.g., `{ role: { $ne: 'admin' } }`)

## API Response Format

**Success Responses:**
- Single resource: `{ message: "...", data: {...} }`
- List resources: `[{...}, {...}]`
- Stats: `{ totalStudents: 0, totalProfessors: 0, totalCourses: 0 }`

**Error Responses:**
- `{ message: "Error description" }`

## Future Enhancements (Potential)

- File upload handling (multer integration)
- Course enrollment API for students
- Grade analytics and statistics
- Notification system
- Assignment submission system
- Discussion forums
- Real-time updates (WebSocket integration)


# University Portal - Client

## Project Overview

This is the frontend client application for the **Tech Hack University Portal**, a comprehensive academic management system. Built with React.js, the client provides an intuitive user interface for three distinct user roles: **Admin**, **Professor**, and **Student**. The application features role-based routing, protected routes, and a modern UI built with Tailwind CSS.

## Technology Stack

- **Framework**: React.js v19.1.1
- **Routing**: React Router DOM v7.8.2
- **HTTP Client**: Axios v1.11.0
- **Styling**: Tailwind CSS v3.4.4
- **Build Tool**: Create React App (react-scripts v5.0.1)
- **Testing**: React Testing Library (@testing-library/react v16.3.0)

## Project Structure

```
client/
├── public/
│   ├── index.html          # HTML template
│   ├── manifest.json       # PWA manifest
│   └── robots.txt          # SEO robots file
├── src/
│   ├── components/
│   │   ├── auth/           # Authentication components
│   │   │   ├── AdminLogin.jsx
│   │   │   ├── ForgotPassword.jsx
│   │   │   ├── ProfessorLogin.jsx
│   │   │   └── StudentLogin.jsx
│   │   ├── dashboards/     # Role-specific dashboards
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── AdminLayout.jsx
│   │   │   ├── CreateCourseModal.jsx
│   │   │   ├── CreateCoursePage.jsx
│   │   │   ├── CreateUserModal.jsx
│   │   │   ├── ProfessorDashboard.jsx
│   │   │   └── StudentDashboard.jsx
│   │   ├── LandingPage.jsx
│   │   └── ProtectedRoute.jsx
│   ├── context/
│   │   └── AuthContext.jsx  # Global authentication state
│   ├── App.js              # Main app component with routing
│   ├── index.js            # React entry point
│   └── index.css           # Global styles
├── package.json
├── tailwind.config.js      # Tailwind CSS configuration
└── postcss.config.js       # PostCSS configuration
```

## Application Architecture

### Routing Structure

The application uses React Router v7 for client-side routing with the following structure:

**Public Routes:**
- `/` - Landing page with role selection
- `/student/login` - Student login page
- `/professor/login` - Professor login page
- `/admin/login` - Admin login page
- `/forgot-password` - Password reset page

**Protected Routes:**
- `/student/dashboard` - Student dashboard (Student role only)
- `/professor/dashboard` - Professor dashboard (Professor role only)
- `/admin/dashboard` - Admin dashboard (Admin role only)
  - `/admin/dashboard/create-course` - Create course page (nested route)

**Route Protection:**
- All dashboard routes are protected by `ProtectedRoute` component
- Role-based access control enforced at route level
- Unauthorized users redirected to landing page

## Core Components

### 1. Authentication Context (`context/AuthContext.jsx`)

Global state management for authentication.

**State:**
- `user`: Current authenticated user object
- `loading`: Loading state during auth verification

**Methods:**
- `login(email, password, role)`: Authenticates user and stores JWT token
- `logout()`: Clears authentication state and token
- `forgotPassword(email, role)`: Initiates password reset flow
- `verifyOTP(email, role, otp)`: Verifies OTP for password reset
- `resetPassword(email, role, otp, newPassword)`: Resets user password

**Features:**
- Automatic token verification on app load
- Token stored in localStorage
- Axios default headers configured with token
- API URL configurable via `REACT_APP_API_URL` environment variable

### 2. Protected Route Component (`components/ProtectedRoute.jsx`)

Route guard component that enforces authentication and role-based access.

**Props:**
- `children`: Component to render if authorized
- `allowedRoles`: Array of allowed roles (e.g., `['student']`, `['admin']`)

**Functionality:**
- Shows loading spinner while checking auth state
- Redirects to landing page if not authenticated
- Redirects to landing page if user role not in `allowedRoles`
- Renders children only if all checks pass

### 3. Landing Page (`components/LandingPage.jsx`)

Entry point of the application with role selection cards.

**Features:**
- Modern gradient background with dot pattern
- Three role selection cards (Student, Professor, Admin)
- Hover animations and transitions
- Responsive design (mobile-friendly)
- Direct links to respective login pages

### 4. Authentication Components (`components/auth/`)

#### StudentLogin.jsx
- Email and password input fields
- Role selection (student)
- Form validation
- Error message display
- Redirects to student dashboard on success

#### ProfessorLogin.jsx
- Email and password input fields
- Role selection (professor)
- Form validation
- Error message display
- Redirects to professor dashboard on success

#### AdminLogin.jsx
- Email and password input fields
- Role selection (admin)
- Form validation
- Error message display
- Redirects to admin dashboard on success

#### ForgotPassword.jsx
- Multi-step password reset flow:
  1. Email and role input
  2. OTP verification
  3. New password entry
- Integration with AuthContext methods
- Success/error message display

### 5. Dashboard Components (`components/dashboards/`)

#### StudentDashboard.jsx

**Features:**
- Tabbed interface with three sections:
  - **My Courses**: Displays enrolled courses with professor information
  - **My Grades**: Table view of all grades with course and semester
  - **Study Materials**: Grid view of available materials with download links

**Data Fetching:**
- Fetches courses: `GET /api/student/courses`
- Fetches grades: `GET /api/student/grades`
- Fetches materials: `GET /api/student/materials`
- Parallel API calls using `Promise.all()`

**UI Elements:**
- Loading spinner during data fetch
- Error message display
- Empty state messages
- Responsive grid layouts
- Logout button

#### ProfessorDashboard.jsx

**Features:**
- Displays all courses taught by the professor
- Shows enrolled students for each course
- Student count per course
- Course code and name display

**Data Fetching:**
- Fetches courses: `GET /api/professor/courses`
- Populated with student information

**UI Elements:**
- Loading spinner
- Error message display
- Empty state message
- Course cards with student lists
- Logout button

#### AdminDashboard.jsx

**Features:**
- Dashboard statistics cards:
  - Total Students count
  - Total Professors count
  - Total Courses count
- Course management section:
  - List of all courses
  - Create course button (links to create course page)
- User management section:
  - List of all users (students and professors)
  - Create user button (opens modal)
  - User table with details

**Data Fetching:**
- Fetches stats: `GET /api/admin/stats`
- Fetches users: `GET /api/admin/users`
- Fetches courses: `GET /api/courses`

**Modals:**
- `CreateUserModal`: Modal for creating new users
- Integrated with `CreateCoursePage` for course creation

#### AdminLayout.jsx

Layout wrapper for admin routes with nested routing support.

**Features:**
- Sidebar navigation (if implemented)
- Header with logout functionality
- Outlet for nested routes (`/admin/dashboard/create-course`)

#### CreateCoursePage.jsx

Page for creating new courses (Admin only).

**Features:**
- Course creation form:
  - Course name
  - Course code
  - Professor selection
  - Department
  - Credits
- Form validation
- API integration: `POST /api/courses`
- Success/error handling

#### CreateUserModal.jsx

Modal component for creating new users (Admin only).

**Features:**
- User creation form:
  - Name
  - Email
  - Password
  - Role selection (student/professor)
  - Department
  - Student ID (for students)
  - Professor ID (for professors)
- Conditional fields based on role
- Form validation
- API integration: `POST /api/admin/users`
- Error message display

## State Management

### Authentication State
- Managed globally via `AuthContext`
- Persisted in localStorage (JWT token)
- Automatically verified on app initialization

### Component State
- Each dashboard component manages its own local state:
  - `loading`: Loading state for API calls
  - `error`: Error message state
  - `data`: Fetched data (courses, grades, materials, etc.)
  - `activeTab`: Current tab (for StudentDashboard)

## API Integration

### Base Configuration
- API URL: `process.env.REACT_APP_API_URL || 'http://localhost:5000/api'`
- Axios default headers: `Authorization: Bearer <token>`
- Token automatically included in all authenticated requests

### API Endpoints Used

**Authentication:**
- `POST /api/auth/login` - User login
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/verify-otp` - Verify OTP
- `POST /api/auth/reset-password` - Reset password
- `GET /api/auth/me` - Get current user

**Student:**
- `GET /api/student/courses` - Get enrolled courses
- `GET /api/student/grades` - Get grades
- `GET /api/student/materials` - Get study materials

**Professor:**
- `GET /api/professor/courses` - Get taught courses

**Admin:**
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/users` - Get all users
- `POST /api/admin/users` - Create user
- `GET /api/courses` - Get all courses
- `POST /api/courses` - Create course

## Styling

### Tailwind CSS
- Utility-first CSS framework
- Responsive design with breakpoints (sm, md, lg)
- Custom color scheme:
  - Blue: Student theme
  - Green: Professor theme
  - Purple: Admin theme
  - Red: Logout/danger actions

### Design Patterns
- Card-based layouts
- Tab navigation
- Modal dialogs
- Loading spinners
- Hover effects and transitions
- Gradient backgrounds
- Shadow effects

## Environment Variables

Create a `.env` file in the client root directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

**Note:** In production, update this to your production API URL.

## Setup & Installation

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment:**
   - Create `.env` file with `REACT_APP_API_URL`
   - Ensure backend server is running

3. **Start Development Server:**
   ```bash
   npm start
   ```
   - Opens at `http://localhost:3000`
   - Hot reload enabled

4. **Build for Production:**
   ```bash
   npm run build
   ```
   - Creates optimized production build in `build/` directory

## Scripts

- `npm start`: Starts development server (port 3000)
- `npm run build`: Creates production build
- `npm test`: Runs test suite
- `npm run eject`: Ejects from Create React App (irreversible)
- `npm run tailwind-init`: Initializes Tailwind CSS configuration

## Key Features & Functionalities

### 1. **Role-Based User Interface**
   - Three distinct login pages for each role
   - Role-specific dashboards with tailored functionality
   - Protected routes enforce role-based access

### 2. **Authentication Flow**
   - Login with email, password, and role
   - JWT token storage in localStorage
   - Automatic token verification on app load
   - Secure logout with token cleanup
   - Password reset with OTP verification

### 3. **Student Features**
   - View enrolled courses with professor information
   - View grades organized by course and semester
   - Access study materials for enrolled courses
   - Download materials via file URLs
   - Tabbed interface for easy navigation

### 4. **Professor Features**
   - View all assigned courses
   - See enrolled students for each course
   - Student count per course
   - Course code and name display

### 5. **Admin Features**
   - Dashboard with system statistics
   - User management (view, create users)
   - Course management (view, create courses)
   - Modal-based user creation
   - Dedicated course creation page

### 6. **Responsive Design**
   - Mobile-friendly layouts
   - Responsive grid systems
   - Adaptive navigation
   - Touch-friendly buttons

### 7. **Error Handling**
   - API error messages displayed to users
   - Loading states during data fetching
   - Empty state messages
   - Form validation feedback

### 8. **User Experience**
   - Smooth page transitions
   - Loading indicators
   - Hover effects and animations
   - Modern, clean UI design
   - Intuitive navigation

## Component Communication

### Parent-Child Communication
- Props passed from parent to child components
- Callback functions for child-to-parent communication
- Example: `CreateUserModal` calls `onUserCreated` callback

### Context Communication
- `AuthContext` provides global authentication state
- All components access auth via `useAuth()` hook
- Automatic re-renders on auth state changes

## Data Flow

1. **User Login:**
   - User submits login form
   - `AuthContext.login()` called
   - API request to `/api/auth/login`
   - Token stored in localStorage
   - User state updated
   - Redirect to role-specific dashboard

2. **Dashboard Data Loading:**
   - Component mounts
   - `useEffect` hook triggers API calls
   - Loading state set to true
   - API requests made with JWT token
   - Data received and state updated
   - Loading state set to false
   - UI renders with data

3. **Protected Route Access:**
   - User navigates to protected route
   - `ProtectedRoute` checks auth state
   - Verifies user role matches allowed roles
   - Renders component or redirects

## Security Considerations

1. **Token Storage:**
   - JWT tokens stored in localStorage
   - Tokens automatically included in API requests
   - Tokens cleared on logout

2. **Route Protection:**
   - Client-side protection via `ProtectedRoute`
   - Server-side validation still required
   - Unauthorized access redirects to landing page

3. **API Security:**
   - All authenticated requests include JWT token
   - Token verification handled by backend
   - Role-based access enforced by backend

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- React 19.1.1 requires modern JavaScript support
- Tailwind CSS requires CSS Grid and Flexbox support

## Performance Optimizations

1. **Code Splitting:**
   - React Router handles route-based code splitting
   - Components loaded on demand

2. **API Calls:**
   - Parallel API calls using `Promise.all()` where possible
   - Loading states prevent multiple simultaneous requests

3. **Re-renders:**
   - Context API minimizes unnecessary re-renders
   - Local state management for component-specific data

## Testing

- React Testing Library configured
- Test files should be placed alongside components
- Run tests with `npm test`

## Future Enhancements (Potential)

- Course enrollment functionality for students
- Grade upload interface for professors
- Material upload interface for professors
- Real-time notifications
- Search and filter functionality
- Pagination for large data sets
- Dark mode theme
- Accessibility improvements (ARIA labels, keyboard navigation)
- Progressive Web App (PWA) features
- File upload with preview
- Grade analytics and charts
- Student profile editing
- Course enrollment requests

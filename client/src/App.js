import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Import Layout and Page Components
import LandingPage from './components/LandingPage';
import StudentLogin from './components/auth/StudentLogin';
import ProfessorLogin from './components/auth/ProfessorLogin';
import AdminLogin from './components/auth/AdminLogin';
import ForgotPassword from './components/auth/ForgotPassword';
import StudentDashboard from './components/dashboards/StudentDashboard';
import ProfessorDashboard from './components/dashboards/ProfessorDashboard';
import AdminLayout from './components/dashboards/AdminLayout';
import AdminDashboard from './components/dashboards/AdminDashboard';
import CreateCoursePage from './components/dashboards/CreateCoursePage';


function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/student/login" element={<StudentLogin />} />
          <Route path="/professor/login" element={<ProfessorLogin />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Student Protected Route */}
          <Route 
            path="/student/dashboard" 
            element={
              <ProtectedRoute allowedRoles={['student']}>
                <StudentDashboard />
              </ProtectedRoute>
            } 
          />

          {/* Professor Protected Route */}
          <Route 
            path="/professor/dashboard" 
            element={
              <ProtectedRoute allowedRoles={['professor']}>
                <ProfessorDashboard />
              </ProtectedRoute>
            } 
          />
          
          {/* Admin Protected Routes (Nested) */}
          <Route 
            path="/admin/dashboard" 
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="create-course" element={<CreateCoursePage />} />
          </Route>
          
          {/* Catch-all route to redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
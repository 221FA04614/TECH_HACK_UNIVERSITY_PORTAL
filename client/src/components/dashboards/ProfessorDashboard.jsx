import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';

const ProfessorDashboard = () => {
  const { user, logout } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
        const response = await axios.get(`${API_URL}/professor/courses`);
        setCourses(response.data);
      } catch (err) {
        setError('Failed to fetch courses.');
        console.error('Fetch courses error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-green-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Professor Dashboard</h1>
            <p className="text-gray-600 mt-1">Welcome, {user?.name}!</p>
          </div>
          <button
            onClick={logout}
            className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {error && <div className="bg-red-100 text-red-700 p-4 rounded-md mb-6">{error}</div>}
        
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">My Courses</h2>
          {courses.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {courses.map(course => (
                <div key={course._id} className="border border-gray-200 rounded-lg p-4">
                  <h3 className="text-lg font-bold text-gray-900">{course.name}</h3>
                  <p className="text-sm text-gray-500">{course.code}</p>
                  <div className="mt-4">
                    <h4 className="font-semibold">Enrolled Students ({course.students.length})</h4>
                    {course.students.length > 0 ? (
                      <ul className="list-disc list-inside mt-2 text-sm text-gray-600">
                        {course.students.map(student => (
                          <li key={student._id}>{student.name} ({student.email})</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-gray-500 mt-2">No students enrolled yet.</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">You are not assigned to any courses.</p>
          )}
        </div>
      </main>
    </div>
  );
};

export default ProfessorDashboard;
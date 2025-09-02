import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';

const StudentDashboard = () => {
  const { user, logout } = useAuth();
  const [courses, setCourses] = useState([]);
  const [grades, setGrades] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [activeTab, setActiveTab] = useState('courses');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
        const [coursesRes, gradesRes, materialsRes] = await Promise.all([
          axios.get(`${API_URL}/student/courses`),
          axios.get(`${API_URL}/student/grades`),
          axios.get(`${API_URL}/student/materials`)
        ]);

        setCourses(coursesRes.data);
        setGrades(gradesRes.data);
        setMaterials(materialsRes.data);
      } catch (err) {
        setError('Failed to fetch dashboard data. Please try again later.');
        console.error('Fetch data error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Student Dashboard</h1>
            <p className="text-gray-600 mt-1">Welcome back, {user?.name}!</p>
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
        {error && <div className="bg-red-100 text-red-700 p-4 rounded-md mb-4 text-center">{error}</div>}
        
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            <button onClick={() => setActiveTab('courses')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'courses' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              My Courses
            </button>
            <button onClick={() => setActiveTab('grades')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'grades' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              My Grades
            </button>
            <button onClick={() => setActiveTab('materials')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'materials' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              Study Materials
            </button>
          </nav>
        </div>

        <div className="mt-8">
          {/* Courses Tab */}
          {activeTab === 'courses' && (
             <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {courses.length > 0 ? courses.map(course => (
                <div key={course._id} className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-xl font-semibold text-gray-800">{course.name}</h3>
                  <p className="text-gray-500 mt-1">Code: {course.code}</p>
                  <p className="text-gray-600 mt-2">Professor: {course.professor?.name}</p>
                </div>
              )) : <p className="text-gray-500 col-span-full text-center py-10">You are not enrolled in any courses.</p>}
            </div>
          )}

          {/* Grades Tab */}
          {activeTab === 'grades' && (
            <div className="bg-white shadow rounded-lg overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Semester</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {grades.length > 0 ? grades.map(grade => (
                    <tr key={grade._id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{grade.course?.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{grade.grade}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{grade.semester}</td>
                    </tr>
                  )) : (<tr><td colSpan="3" className="text-center py-10 text-gray-500">No grades are available.</td></tr>)}
                </tbody>
              </table>
            </div>
          )}

          {/* Materials Tab */}
          {activeTab === 'materials' && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {materials.length > 0 ? materials.map(material => (
                <div key={material._id} className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-xl font-semibold text-gray-800">{material.title}</h3>
                  <p className="text-gray-500 mt-1">{material.course?.name}</p>
                  <p className="text-gray-600 mt-2">{material.description}</p>
                  {material.fileUrl && <a href={material.fileUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline mt-4 inline-block">Download</a>}
                </div>
              )) : <p className="text-gray-500 col-span-full text-center py-10">No study materials have been uploaded.</p>}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;
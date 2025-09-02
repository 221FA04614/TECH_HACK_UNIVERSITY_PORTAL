import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // Import Link
import axios from 'axios';
import CreateUserModal from './CreateUserModal';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isUserModalOpen, setUserModalOpen] = useState(false);

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

  const fetchData = async () => {
    // This function remains the same to fetch all data
    try {
      setLoading(true);
      const [statsRes, usersRes, coursesRes] = await Promise.all([
        axios.get(`${API_URL}/admin/stats`),
        axios.get(`${API_URL}/admin/users`),
        axios.get(`${API_URL}/courses`),
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data);
      setCourses(coursesRes.data);
    } catch (err) {
      console.error('Fetch admin data error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleUserCreated = async (userData, setModalError) => {
    try {
      await axios.post(`${API_URL}/admin/users`, userData);
      setUserModalOpen(false);
      fetchData();
    } catch (err) {
      setModalError(err.response?.data?.message || 'Failed to create user.');
    }
  };

  if (loading) {
    return <div className="text-center p-8">Loading...</div>;
  }

  return (
    <div className="space-y-8">
      <CreateUserModal isOpen={isUserModalOpen} onClose={() => setUserModalOpen(false)} onUserCreated={handleUserCreated} />
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow"><h3 className="text-lg font-medium">Total Students</h3><p className="text-3xl font-bold text-blue-600">{stats?.totalStudents ?? 0}</p></div>
          <div className="bg-white p-6 rounded-lg shadow"><h3 className="text-lg font-medium">Total Professors</h3><p className="text-3xl font-bold text-green-600">{stats?.totalProfessors ?? 0}</p></div>
          <div className="bg-white p-6 rounded-lg shadow"><h3 className="text-lg font-medium">Total Courses</h3><p className="text-3xl font-bold text-purple-600">{stats?.totalCourses ?? 0}</p></div>
      </div>

      {/* Course Management */}
      <div className="bg-white shadow rounded-lg">
        <div className="p-6 flex justify-between items-center">
            <h2 className="text-xl font-semibold">Course Management</h2>
            <Link to="/admin/dashboard/create-course" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                + Create Course
            </Link>
        </div>
        <table className="min-w-full divide-y divide-gray-200">
            {/* ... Course Table ... */}
        </table>
      </div>

      {/* User Management */}
      <div className="bg-white shadow rounded-lg">
        <div className="p-6 flex justify-between items-center">
            <h2 className="text-xl font-semibold">User Management</h2>
            <button onClick={() => setUserModalOpen(true)} className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                + Create User
            </button>
        </div>
        <table className="min-w-full divide-y divide-gray-200">
            {/* ... User Table ... */}
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const CreateCoursePage = () => {
  const [professors, setProfessors] = useState([]);
  const [formData, setFormData] = useState({ name: '', code: '', professorId: '', department: '', credits: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  
  useEffect(() => {
    // Fetch the list of professors to populate the dropdown
    const fetchProfessors = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/admin/users');
        const profs = res.data.filter(user => user.role === 'professor');
        setProfessors(profs);
        if (profs.length > 0) {
          setFormData(prev => ({ ...prev, professorId: profs[0]._id }));
        }
      } catch (err) {
        setError('Could not load professors.');
      } finally {
        setLoading(false);
      }
    };
    fetchProfessors();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await axios.post('http://localhost:5000/api/courses', formData);
      navigate('/admin/dashboard'); // Go back to the dashboard on success
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create course.');
    }
  };

  if (loading) return <div>Loading professors...</div>

  return (
    <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-6">Create New Course</h2>
      {error && <p className="text-red-500 bg-red-100 p-3 rounded mb-4">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Form fields */}
        <input type="text" name="name" placeholder="Course Name" required onChange={handleChange} className="w-full p-2 border rounded" />
        <input type="text" name="code" placeholder="Course Code (e.g., CS101)" required onChange={handleChange} className="w-full p-2 border rounded" />
        <input type="text" name="department" placeholder="Department" required onChange={handleChange} className="w-full p-2 border rounded" />
        <input type="number" name="credits" placeholder="Credits" required onChange={handleChange} className="w-full p-2 border rounded" />
        <label htmlFor="professorId" className="block text-sm font-medium text-gray-700">Assign Professor</label>
        <select id="professorId" name="professorId" value={formData.professorId} onChange={handleChange} className="w-full p-2 border rounded bg-white">
          {professors.length > 0 ? professors.map(prof => (
            <option key={prof._id} value={prof._id}>{prof.name}</option>
          )) : <option disabled>No professors found</option>}
        </select>
        <div className="flex justify-end space-x-4 pt-4">
          <Link to="/admin/dashboard" className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Cancel</Link>
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Create Course</button>
        </div>
      </form>
    </div>
  );
};

export default CreateCoursePage;
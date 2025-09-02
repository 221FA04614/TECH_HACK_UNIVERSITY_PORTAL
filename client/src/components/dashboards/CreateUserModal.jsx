import React, { useState } from 'react';

const CreateUserModal = ({ isOpen, onClose, onUserCreated }) => {
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', role: 'student',
    department: '', studentId: '', professorId: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Pass the form data to the parent component to handle the API call
    onUserCreated(formData, setError);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Create New User</h2>
        {error && <p className="text-red-500 bg-red-100 p-3 rounded mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <select name="role" value={formData.role} onChange={handleChange} className="w-full p-2 border rounded">
            <option value="student">Student</option>
            <option value="professor">Professor</option>
          </select>
          <input type="text" name="name" placeholder="Full Name" required onChange={handleChange} className="w-full p-2 border rounded" />
          <input type="email" name="email" placeholder="Email Address" required onChange={handleChange} className="w-full p-2 border rounded" />
          <input type="password" name="password" placeholder="Password" required onChange={handleChange} className="w-full p-2 border rounded" />
          <input type="text" name="department" placeholder="Department" required onChange={handleChange} className="w-full p-2 border rounded" />
          
          {formData.role === 'student' && (
            <input type="text" name="studentId" placeholder="Student ID" required onChange={handleChange} className="w-full p-2 border rounded" />
          )}
          {formData.role === 'professor' && (
            <input type="text" name="professorId" placeholder="Professor ID" required onChange={handleChange} className="w-full p-2 border rounded" />
          )}

          <div className="flex justify-end space-x-4 mt-6">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Create User</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateUserModal;
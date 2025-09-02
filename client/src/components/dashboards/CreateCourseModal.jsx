import React, { useState, useEffect } from 'react';

const CreateCourseModal = ({ isOpen, onClose, onCourseCreated, professors }) => {
  const [formData, setFormData] = useState({ name: '', code: '', professorId: '', department: '', credits: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    // Set a default professor if the list is available
    if (professors.length > 0) {
      setFormData(prev => ({ ...prev, professorId: professors[0]._id }));
    }
  }, [professors]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onCourseCreated(formData, setError);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Create New Course</h2>
        {error && <p className="text-red-500 bg-red-100 p-3 rounded mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" name="name" placeholder="Course Name" required onChange={handleChange} className="w-full p-2 border rounded" />
          <input type="text" name="code" placeholder="Course Code (e.g., CS101)" required onChange={handleChange} className="w-full p-2 border rounded" />
          <input type="text" name="department" placeholder="Department" required onChange={handleChange} className="w-full p-2 border rounded" />
          <input type="number" name="credits" placeholder="Credits" required onChange={handleChange} className="w-full p-2 border rounded" />
          <select name="professorId" value={formData.professorId} onChange={handleChange} className="w-full p-2 border rounded bg-white">
            {professors.map(prof => (
              <option key={prof._id} value={prof._id}>{prof.name}</option>
            ))}
          </select>
          <div className="flex justify-end space-x-4 mt-6">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Create Course</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateCourseModal;
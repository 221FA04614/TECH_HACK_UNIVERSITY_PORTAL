import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ForgotPassword = () => {
  const [step, setStep] = useState(1); // 1: email, 2: otp, 3: new password, 4: success
  const [formData, setFormData] = useState({ email: '', role: 'student', otp: '', newPassword: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { forgotPassword, verifyOTP, resetPassword } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSendOTP = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    const result = await forgotPassword(formData.email, formData.role);
    if (result.success) {
      setMessage(result.message);
      setStep(2);
    } else {
      setError(result.message);
    }
    setLoading(false);
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    const result = await verifyOTP(formData.email, formData.role, formData.otp);
    if (result.success) {
      setMessage(result.message);
      setStep(3);
    } else {
      setError(result.message);
    }
    setLoading(false);
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    if (formData.newPassword.length < 6) {
      return setError('Password must be at least 6 characters long');
    }
    setLoading(true);

    const result = await resetPassword(formData.email, formData.role, formData.otp, formData.newPassword);
    if (result.success) {
      setMessage('Password reset successfully! You can now log in.');
      setStep(4);
    } else {
      setError(result.message);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-lg shadow-md">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Reset Password
          </h2>
        </div>

        {message && !error && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded text-center">
                {message}
            </div>
        )}
        {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded text-center">
                {error}
            </div>
        )}

        {step === 1 && (
          <form onSubmit={handleSendOTP} className="mt-8 space-y-6">
            {/* Form for step 1: Email and Role */}
            <div>
                <label htmlFor="role" className="block text-sm font-medium text-gray-700">I am a:</label>
                <select id="role" name="role" value={formData.role} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                    <option value="student">Student</option>
                    <option value="professor">Professor</option>
                </select>
            </div>
            <div>
                <label htmlFor="email" className="sr-only">Email address</label>
                <input id="email" name="email" type="email" required className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="Email address" value={formData.email} onChange={handleChange} />
            </div>
            <button type="submit" disabled={loading} className="w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50">
              {loading ? 'Sending...' : 'Send OTP'}
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleVerifyOTP} className="mt-8 space-y-6">
            {/* Form for step 2: OTP */}
            <input name="otp" type="text" required className="w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Enter OTP" value={formData.otp} onChange={handleChange} />
            <button type="submit" disabled={loading} className="w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50">
              {loading ? 'Verifying...' : 'Verify OTP'}
            </button>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={handleResetPassword} className="mt-8 space-y-6">
            {/* Form for step 3: New Password */}
            <input name="newPassword" type="password" required className="w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Enter new password" value={formData.newPassword} onChange={handleChange} />
            <button type="submit" disabled={loading} className="w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50">
              {loading ? 'Resetting...' : 'Reset Password'}
            </button>
          </form>
        )}

        <div className="text-sm text-center">
            <Link to="/" className="font-medium text-gray-600 hover:text-gray-500">
                &larr; Back to Home
            </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
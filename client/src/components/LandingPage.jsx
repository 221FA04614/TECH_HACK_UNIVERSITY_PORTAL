import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    // Updated background gradient for a softer feel
    <div className="min-h-screen bg-slate-50 bg-[radial-gradient(#d1d5db_1px,transparent_1px)] [background-size:24px_24px] flex items-center justify-center p-4 font-sans">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-800 mb-4">
            {/* Added a subtle text gradient to the title */}
            Welcome to the <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">Tech Hack</span> University Portal
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Your central hub for academic management. Please select your role to log in.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Student Card */}
          <div className="group bg-white/70 backdrop-blur-sm border border-slate-200 rounded-xl shadow-lg p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ease-in-out">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 transition-transform duration-300">
              {/* Added a minimalist icon */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Student</h3>
            <p className="text-slate-600 mb-8">Access courses, view grades, and download materials.</p>
            <Link to="/student/login" className="inline-block bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg hover:scale-105 transition-all duration-300">
              Student Login
            </Link>
          </div>

          {/* Professor Card */}
          <div className="group bg-white/70 backdrop-blur-sm border border-slate-200 rounded-xl shadow-lg p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ease-in-out">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 transition-transform duration-300">
              {/* Added a minimalist icon */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Professor</h3>
            <p className="text-slate-600 mb-8">Manage courses, upload grades, and share materials.</p>
            <Link to="/professor/login" className="inline-block bg-green-600 text-white font-semibold px-8 py-3 rounded-lg shadow-md hover:bg-green-700 hover:shadow-lg hover:scale-105 transition-all duration-300">
              Professor Login
            </Link>
          </div>

          {/* Admin Card */}
          <div className="group bg-white/70 backdrop-blur-sm border border-slate-200 rounded-xl shadow-lg p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ease-in-out">
            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 transition-transform duration-300">
              {/* Added a minimalist icon */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                 <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                 <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Administrator</h3>
            <p className="text-slate-600 mb-8">Manage users, oversee operations, and view analytics.</p>
            <Link to="/admin/login" className="inline-block bg-purple-600 text-white font-semibold px-8 py-3 rounded-lg shadow-md hover:bg-purple-700 hover:shadow-lg hover:scale-105 transition-all duration-300">
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
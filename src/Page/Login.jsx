import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    const inputEmail = email.trim();
    const inputPassword = password;
    const inputUsername = username.trim();

    if (inputEmail === "admin@gmail.com" && inputPassword === "admin123") {
      localStorage.setItem('user_role', 'admin');
      localStorage.setItem('school_user', 'Admin / Main Sir');
      navigate('/layout/dashboard');
      return;
    }

    const savedTeachers = localStorage.getItem('school_teachers');
    const teachersList = savedTeachers ? JSON.parse(savedTeachers) : [];
    const matchedTeacher = teachersList.find(
      (t) => t.email === inputEmail && t.password === inputPassword
    );

    if (matchedTeacher) {
      localStorage.setItem('user_role', 'teacher');
      localStorage.setItem('school_user', matchedTeacher.name);
      navigate('/layout/dashboard');
      return;
    }

    const savedStudents = localStorage.getItem('school_students');
    const studentsList = savedStudents ? JSON.parse(savedStudents) : [];
    const matchedStudent = studentsList.find(
      (s) => s.email === inputEmail && s.password === inputPassword
    );

    if (matchedStudent) {
      localStorage.setItem('user_role', 'student');
      localStorage.setItem('school_user', matchedStudent.name);
      navigate('/layout/dashboard');
      return;
    }

    const savedUser = JSON.parse(localStorage.getItem('user'));
    if (
      savedUser &&
      inputUsername === savedUser.username && 
      inputEmail === savedUser.email && 
      inputPassword === savedUser.password
    ) {
      const formattedName = inputUsername.charAt(0).toUpperCase() + inputUsername.slice(1);
      localStorage.setItem('user_role', 'admin'); 
      localStorage.setItem('school_user', formattedName);
      navigate('/layout/dashboard');
      return;
    }

    setError('Invalid credentials or account not found.');
  };

  return (
    <>
    <div className="min-h-[calc(100vh-5rem)] bg-slate-900 text-white flex items-center justify-center px-4 relative overflow-hidden">
      
      <div className='absolute top-10 right-10 w-300px h-300px bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none' />
      <div className='absolute bottom-10 left-10 w-300px h-300px bg-blue-500/5 rounded-full blur-[100px] pointer-events-none' />

      <div className="max-w-md w-full bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/5 relative z-10 shadow-2xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black tracking-tight uppercase text-white">Welcome Back</h2>
          <p className="text-slate-400 mt-2 text-sm">Sign in to access your dashboard</p>
        </div>

        {error && <p className="text-red-400 text-sm mb-4 text-center">{error}</p>}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">Username / Full Name</label>
            <input 
              type="text" 
              required 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">Email Address</label>
            <input 
              type="email" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-semibold text-slate-300">Password</label>
              <a href="#" className="text-sm text-blue-400 hover:underline">Forgot password?</a>
            </div>
            <input 
              type="password" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input type="checkbox" id="remember" className="h-4 w-4 bg-white/5 border-white/10 text-blue-500 rounded focus:ring-blue-500 accent-blue-500" />
              <label htmlFor="remember" className="ml-2 text-sm text-slate-300">Remember me</label>
            </div>
            <Link to="/register" className="text-sm text-blue-400 hover:underline">Create account</Link>
          </div>

          <button 
            type="submit" 
            className="w-full bg-blue-500 hover:bg-blue-700 hover:opacity-90 text-white font-bold py-3 rounded-xl transition-all shadow-lg cursor-pointer tracking-wide uppercase text-sm mt-2"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
    </>
  );
}

export default Login;

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !email.trim() || !password) {
      setError('Please fill in all details.');
      return;
    }

    const userData = {
      username: username.trim(),
      email: email.trim(),
      password: password
    };

    localStorage.setItem('user', JSON.stringify(userData));
    alert('Registration successful! Please login.');
    navigate('/login');
  };

  return (
    <>
    <div className="min-h-[calc(100vh-5rem)] bg-slate-900 text-white flex items-center justify-center px-4 relative overflow-hidden">
      
      <div className='absolute top-10 right-10 w-300px h-300px bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none' />
      <div className='absolute bottom-10 left-10 w-300px h-300px bg-blue-500/5 rounded-full blur-[100px] pointer-events-none' />

      <div className="max-w-md w-full bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/5 relative z-10 shadow-2xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black tracking-tight uppercase text-white">Create Account</h2>
          <p className="text-slate-400 mt-2 text-sm">Sign up to get started with MySchool</p>
        </div>

        {error && <p className="text-red-400 text-sm mb-4 text-center">{error}</p>}

        <form onSubmit={handleRegister} className="space-y-5">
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
            <label className="block text-sm font-semibold text-slate-300 mb-2">Password</label>
            <input 
              type="password" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>

          <div className="text-right">
            <Link to="/login" className="text-sm text-blue-400 hover:underline">Already have an account?</Link>
          </div>

          <button 
            type="submit" 
            className="w-full bg-blue-500 hover:bg-blue-700 hover:opacity-90 text-white font-bold py-3 rounded-xl transition-all shadow-lg cursor-pointer tracking-wide uppercase text-sm mt-2"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
    </>
  );
}

export default Register;

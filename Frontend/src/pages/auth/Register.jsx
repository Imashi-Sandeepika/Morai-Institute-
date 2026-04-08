import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api'; // ADDED

const Register = () => {
  const navigate = useNavigate();

  // ADDED: state for all fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [registrationCode, setRegistrationCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => { // CHANGED: added async
    e.preventDefault();
    setError('');

    // ADDED: check passwords match before calling API
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      // CHANGED: call real backend
      await api.post('/auth/register', {
        name,
        email,
        password,
        registration_code: registrationCode
      });

      // Go to login after successful register
      navigate('/login');
    } catch (err) {
      // ADDED: show backend error
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] flex items-center justify-center p-6">
      <div className="bg-[#f1f5f9] w-full max-w-md rounded-[40px] p-12 shadow-2xl">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-[#1e1b4b] text-white font-extrabold text-3xl w-14 h-14 rounded-xl flex items-center justify-center relative overflow-hidden shadow-lg border border-white/20 mb-4">
            <span className="relative z-10 tracking-tighter flex items-center justify-center">
              <span className="text-white">M</span>
              <span className="absolute bottom-1 right-0 text-emerald-400 text-3xl opacity-90 rotate-12 font-[1000]">v</span>
            </span>
          </div>
          <h1 className="text-xl font-[1000] text-gray-900 tracking-tight">Morai Institute OS</h1>
          <p className="text-[12px] text-gray-400 font-bold uppercase mt-1 tracking-wider">Create your account</p>
        </div>

        {/* ADDED: error message */}
        {error && (
          <div className="bg-red-100 text-red-700 text-sm font-bold p-3 rounded-xl mb-4 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-[12px] font-[900] text-gray-700 ml-1 mb-2 uppercase tracking-wide">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)} // ADDED
              className="w-full bg-[#e2e8f0] border-none rounded-full py-4 px-6 font-bold text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 placeholder-gray-400"
              required
            />
          </div>
          <div>
            <label className="block text-[12px] font-[900] text-gray-700 ml-1 mb-2 uppercase tracking-wide">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)} // ADDED
              className="w-full bg-[#e2e8f0] border-none rounded-full py-4 px-6 font-bold text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 placeholder-gray-400"
              required
            />
          </div>
          <div>
            <label className="block text-[12px] font-[900] text-gray-700 ml-1 mb-2 uppercase tracking-wide">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)} // ADDED
              className="w-full bg-[#e2e8f0] border-none rounded-full py-4 px-6 font-bold text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 placeholder-gray-400"
              required
            />
          </div>
          <div>
            <label className="block text-[12px] font-[900] text-gray-700 ml-1 mb-2 uppercase tracking-wide">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Enter Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)} // ADDED
              className="w-full bg-[#e2e8f0] border-none rounded-full py-4 px-6 font-bold text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 placeholder-gray-400"
              required
            />
          </div>

          {/* ADDED: Registration Code field */}
          <div>
            <label className="block text-[12px] font-[900] text-gray-700 ml-1 mb-2 uppercase tracking-wide">
              Registration Code
            </label>
            <input
              type="text"
              placeholder="Enter your code e.g. ST-54657"
              value={registrationCode}
              onChange={(e) => setRegistrationCode(e.target.value)}
              className="w-full bg-[#e2e8f0] border-none rounded-full py-4 px-6 font-bold text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 placeholder-gray-400"
              required
            />
            <p className="text-[11px] text-gray-400 ml-2 mt-1">
              Get this code from your institute admin
            </p>
          </div>

          <button
            type="submit"
            disabled={loading} // ADDED
            className="w-full bg-[#3b82f6] hover:bg-blue-700 text-white font-[900] py-4 rounded-xl text-sm transition-all shadow-lg active:scale-95 mt-4 disabled:opacity-50"
          >
            {loading ? 'Creating account...' : 'Registration'} {/* CHANGED */}
          </button>
        </form>

        <div className="mt-8 text-center">
          <Link
            to="/login"
            className="text-[12px] font-bold text-gray-600 hover:text-blue-600 transition-colors"
          >
            Already have an account?{' '}
            <span className="text-gray-900 underline underline-offset-4">Login Here</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;    
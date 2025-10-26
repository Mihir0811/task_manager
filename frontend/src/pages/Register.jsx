import React, { useState } from 'react';
import api from '../api/api';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import WavyBackground from '../components/WavyBackground';

const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', { username, email, password });
      toast.success('Registration successful! Please log in.');
      navigate('/login');
    } catch (error) {
      toast.error('Registration failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center p-4">
      <div className="relative w-full max-w-4xl flex bg-background rounded-2xl shadow-2xl overflow-hidden">
        <div className="w-1/2 p-12 flex flex-col justify-center">
          <h1 className="text-4xl font-bold text-text-primary mb-2">Create Account</h1>
          <p className="text-text-secondary mb-8">Join us and start managing your tasks!</p>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" />
              <input 
                type="text" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
                placeholder="Username"
                className="w-full bg-secondary border border-gray-200 rounded-full pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-light"
                required
              />
            </div>
            <div className="relative">
              <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" />
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder="E-mail"
                className="w-full bg-secondary border border-gray-200 rounded-full pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-light"
                required
              />
            </div>
            <div className="relative">
              <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" />
              <input 
                type={showPassword ? 'text' : 'password'} 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="Password"
                className="w-full bg-secondary border border-gray-200 rounded-full pl-12 pr-12 py-3 focus:outline-none focus:ring-2 focus:ring-primary-light"
                required
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary">
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            <button 
              type="submit" 
              className="w-full bg-gradient-to-r from-primary to-primary-dark text-white font-bold py-3 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              CREATE ACCOUNT
            </button>
          </form>
          <p className="text-center text-text-secondary mt-8 text-sm">
            Already have an account? <Link to="/login" className="font-semibold text-primary hover:underline">Sign In</Link>
          </p>
        </div>
        <div className="w-1/2 relative flex flex-col items-center justify-center p-12 text-white">
          <WavyBackground />
          <div className="relative z-10 text-center">
            <h2 className="text-4xl font-bold mb-4">Join Our Community</h2>
            <p className="text-lg leading-relaxed">
              Become a part of our community and take control of your tasks with ease and efficiency.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;

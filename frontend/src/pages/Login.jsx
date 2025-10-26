import React, { useState } from 'react';
import api from '../api/api';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import WavyBackground from '../components/WavyBackground';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/auth/login', { email, password });
      login(response.data.access_token);
      toast.success('Login successful!');
      navigate('/home');
    } catch (error) {
      toast.error('Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center p-4">
      <div className="relative w-full max-w-4xl flex bg-background rounded-2xl shadow-2xl overflow-hidden">
        <div className="w-1/2 p-12 flex flex-col justify-center">
          <h1 className="text-4xl font-bold text-text-primary mb-2">Hello!</h1>
          <p className="text-text-secondary mb-8">Sign in to your account</p>
          <form onSubmit={handleSubmit} className="space-y-6">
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
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center text-text-secondary">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-primary rounded focus:ring-primary-light" />
                <span className="ml-2">Remember me</span>
              </label>
              <a href="#" className="font-medium text-primary hover:underline">Forgot password?</a>
            </div>
            <button 
              type="submit" 
              className="w-full bg-gradient-to-r from-primary to-primary-dark text-white font-bold py-3 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              SIGN IN
            </button>
          </form>
          <p className="text-center text-text-secondary mt-8 text-sm">
            Don't have an account? <Link to="/register" className="font-semibold text-primary hover:underline">Create</Link>
          </p>
        </div>
        <div className="w-1/2 relative flex flex-col items-center justify-center p-12 text-white">
          <WavyBackground />
          <div className="relative z-10 text-center">
            <h2 className="text-4xl font-bold mb-4">Welcome Back!</h2>
            <p className="text-lg leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed pharetra magna nisl, at posuere sem dapibus sed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

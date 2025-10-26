import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FaTasks, FaUserCircle, FaSignOutAlt } from 'react-icons/fa';

const Navbar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-background shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <FaTasks className="text-primary" size={28} />
          <h1 className="text-2xl font-bold text-text-primary">TaskManager</h1>
        </div>
        <div className="relative">
          <button onClick={() => setDropdownOpen(!dropdownOpen)} className="flex items-center space-x-2 text-text-primary hover:text-primary transition-colors duration-300">
            <FaUserCircle size={32} />
          </button>
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-background border border-gray-200 rounded-lg shadow-xl z-20">
              <button 
                onClick={handleLogout} 
                className="w-full flex items-center space-x-3 px-4 py-3 text-left text-text-secondary hover:bg-secondary transition-colors duration-300"
              >
                <FaSignOutAlt />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

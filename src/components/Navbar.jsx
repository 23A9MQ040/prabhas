import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMenu, FiX, FiSearch, FiUser, FiLogOut, FiFilm, FiHome, FiStar, FiCalendar, FiBookOpen, FiImage, FiUsers, FiMonitor, FiShield } from 'react-icons/fi';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { user, isLoggedIn, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate(`/movies?q=${searchQuery}`);
  };

  const navLinks = [
    { to: '/', icon: <FiHome />, label: 'Home' },
    { to: '/movies', icon: <FiFilm />, label: 'Movies' },
    { to: '/guest-appearances', icon: <FiStar />, label: 'Cameos' },
    { to: '/news', icon: <FiBookOpen />, label: 'News' },
    { to: '/events', icon: <FiCalendar />, label: 'Events' },
    { to: '/gallery', icon: <FiImage />, label: 'Gallery' },
    { to: '/fan-zone', icon: <FiUsers />, label: 'Fan Zone' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50" style={{background:'rgba(10,10,15,0.85)',backdropFilter:'blur(20px)',borderBottom:'1px solid rgba(255,255,255,0.06)'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl font-black" style={{background:'linear-gradient(135deg,#a855f7,#00d4ff)'}}>P</div>
            <span className="text-xl font-bold neon-text hidden sm:block">PRABHAS</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-gray-300 hover:text-white transition-all" style={{hover:{background:'rgba(255,255,255,0.05)'}}}>
                {link.icon}{link.label}
              </Link>
            ))}
            {isAdmin && (
              <Link to="/admin" className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-purple-400 hover:text-purple-300 transition-all">
                <FiShield />Admin
              </Link>
            )}
          </div>

          {/* Search + Auth */}
          <div className="flex items-center gap-3">
            <form onSubmit={handleSearch} className="hidden md:flex">
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search movies..." className="glass-input pl-9 py-2 w-48 text-sm" />
              </div>
            </form>
            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-400 hidden sm:block">{user?.name}</span>
                <button onClick={logout} className="p-2 rounded-lg text-gray-400 hover:text-red-400 transition-colors" title="Logout"><FiLogOut /></button>
              </div>
            ) : (
              <Link to="/login" className="neon-btn text-sm py-2 px-4"><FiUser className="text-sm"/>Login</Link>
            )}
            <button className="lg:hidden p-2 text-gray-300" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <FiX size={22}/> : <FiMenu size={22}/>}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden animate-slideUp" style={{background:'rgba(10,10,15,0.95)',borderTop:'1px solid rgba(255,255,255,0.06)'}}>
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-gray-300 hover:text-white transition-all hover:bg-white/5">
                {link.icon}{link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

import { Link, NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './navbar.css';

export default function Navbar() {
  const [theme, setTheme] = useState(() => localStorage.getItem('wondershub_theme') || 'dark');

  useEffect(() => {
    const root = document.body;
    if (theme === 'light') root.classList.add('light-theme'); else root.classList.remove('light-theme');
    localStorage.setItem('wondershub_theme', theme);
  }, [theme]);

  function toggleTheme(){
    setTheme(t => t === 'light' ? 'dark' : 'light');
  }

  return (
    <nav className="nav">
      <div className="nav-inner container">
        <Link to="/" className="brand">WondersHub</Link>
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <div className="nav-links">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/blogs">All Blogs</NavLink>
            <NavLink to="/create">Create Blog</NavLink>
            <NavLink to="/about">About</NavLink>
          </div>
          <button className="theme-toggle btn small" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </div>
    </nav>
  );
}

import { useState, useEffect } from 'react';
import './Nav.css';

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);

  // dark mode
  useEffect(() => {
    if (dark) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [dark]);

  return (
    <nav>
      <div className="nav-bar">

        {/* hamburger */}
        <i 
          className="bx bx-menu sidebarOpen"
          onClick={() => setMenuOpen(true)}
        ></i>

        {/* logo */}
        <span className="logo">
          <a href="#">SEA</a>
        </span>

        {/* menu */}
        <div className={`menu ${menuOpen ? 'active' : ''}`}>

          <div className="logo-toggle">
            <span className="logo">
              <a href="#">SEA</a>
            </span>

            <i 
              className="bx bx-x sidebarClose"
              onClick={() => setMenuOpen(false)}
            ></i>
          </div>

          <ul className="nav-links">
            <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
            <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
            <li><a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a></li>
            <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
          </ul>

        </div>

        {/* dark mode */}
        <div className="darkLight">
          <div 
            className="dark-light"
            onClick={() => setDark(!dark)}
          >
            {dark ? (
              <i className="bx bx-sun"></i>
            ) : (
              <i className="bx bx-moon"></i>
            )}
          </div>
        </div>

      </div>
    </nav>
  )
}

export default Nav;
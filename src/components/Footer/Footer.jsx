import React from 'react'
import './Footer.css'
import { SOCIAL_LINKS } from '../../constants/socialLinks'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-con">

          {/* left */}
          <div className="footer-left">
            <h3>SEASLATT</h3>
            <p>Frontend Developer & Artist</p>
          </div>

          {/* right */}
          <div className="footer-right">
            <a href={SOCIAL_LINKS.instagram} target="_blank"><i className="fa-brands fa-instagram"></i></a>
            <a href={SOCIAL_LINKS.facebook} target="_blank"><i className="fa-brands fa-facebook"></i></a>
            <a href={SOCIAL_LINKS.github} target="_blank"><i className="fa-brands fa-github"></i></a>
          </div>

        </div>

        <p className="footer-copy">
          © 2026 SEASLATT . All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
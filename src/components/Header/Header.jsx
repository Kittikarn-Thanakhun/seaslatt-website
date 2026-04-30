import React from 'react'
import './Header.css'
import htmlImg from '../../assets/img/html.png';
import cssImg from '../../assets/img/css.png';
import jsImg from '../../assets/img/javascript.png';
import pyImg from '../../assets/img/python.png';
import vscodeImg from '../../assets/img/vscode.png';
import reactImg from '../../assets/img/react.png'
import flStudio from '../../assets/img/flstudio.png'


function Header() {
  return (
    <section id="home" className="header">
      <div className="container">
        <div className="header-con">

          <div className="header-text">
            <p className="header-skill">
              Developer | Frontend Developer | UI/UX Designer
            </p>

            <h1>SEASLATT</h1>

            <p className="header-intro">
              Building thoughtful digital experiences through design and code
            </p>

            <ul>
              <li><a href="#projects" className="header-project">My Projects</a></li>
              <li><a href="#contact" className="header-about">Contact</a></li>
            </ul>

            {/* <h2>• Frontend Developer <br />• Web Designer <br />• Music Creator</h2> */}
          </div>

          <section className="container-logo">
            <div className="marquee">
              <div className="track">
                <img src={htmlImg} alt="HTML" width="128" />
                <img src={cssImg} alt="CSS" width="128" />
                <img src={jsImg} alt="JS" width="128" />
                <img src={pyImg} alt="Python" width="128" />
                <img src={vscodeImg} alt="VSCode" width="128" />
                <img src={reactImg} alt="React" width="128" />
                <img src={htmlImg} alt="HTML" width="128" />
                <img src={cssImg} alt="CSS" width="128" />
                <img src={jsImg} alt="JS" width="128" />
                <img src={pyImg} alt="Python" width="128" />
                <img src={vscodeImg} alt="VSCode" width="128" />
                <img src={reactImg} alt="React" width="128" />
                <img src={htmlImg} alt="HTML" width="128" />
                <img src={cssImg} alt="CSS" width="128" />
                <img src={jsImg} alt="JS" width="128" />
                <img src={pyImg} alt="Python" width="128" />
                <img src={vscodeImg} alt="VSCode" width="128" />
                <img src={reactImg} alt="React" width="128" />
              </div>
            </div>
          </section>

        </div>
      </div>
    </section>
  )
}

export default Header
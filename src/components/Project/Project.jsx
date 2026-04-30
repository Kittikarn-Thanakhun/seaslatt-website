import React, { useEffect, useRef } from 'react'
import dieout from '../../assets/img/dieout.PNG'
import dieoutArtist from '../../assets/img/dieout-artist.PNG'
import './Project.css'

function Project() {
  const projectRef = useRef(null);

  useEffect(() => {
    const el = projectRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("show");
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div>
        <section id="projects" className='project reveal' ref={projectRef}>
            <div className="container">
                <div className="project-con">
                    <div className="project-title">
                        <h2>My Project</h2>
                        <a href="https://kittikarn-thanakhun.github.io/dieout-website/" target="_blank"><i class="fa-solid fa-link"></i></a>
                    </div>
                    <div className="project-img">
                        <img src={dieout} alt="dieout" width='600'/>
                        <img src={dieoutArtist} alt="dieoutArtist" width='600' />
                    </div>
                    <div className="project-text">
                        <h3>Dieout Project</h3>
                        <p>เป็นเว็บไซต์ที่ผมพัฒนาขึ้นสำหรับกลุ่ม Dieout จากความชอบและ passion ส่วนตัว 
                            โดยผมรับหน้าที่ออกแบบและพัฒนา Frontend ทั้งหมด ตั้งแต่ UI จนถึงการเขียนโค้ดให้ใช้งานได้จริง<br /><br />

                            เว็บไซต์นี้ใช้สำหรับแสดงข้อมูลสมาชิก ผลงาน และเป็นช่องทางในการติดต่อสำหรับผู้ที่สนใจจ้างงาน 
                            รวมถึงผู้ที่ต้องการบีท ทำมิกซ์ หรือมาสเตอร์เสียงก็สามารถเข้ามาติดต่อผ่านเว็บไซต์ได้<br /><br />

                            Tech: HTML, CSS, JavaScript
                        </p>
                    </div>
                </div>
            </div>
        </section>
    </div>
  )
}

export default Project
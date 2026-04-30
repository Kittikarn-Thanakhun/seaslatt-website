import React, { useEffect, useRef } from 'react'
import './About.css'
import { SOCIAL_LINKS } from '../../constants/socialLinks';
import seaimg from '../../assets/img/seaimg.JPG'


function About() {
  const aboutRef = useRef(null);

  useEffect(() => {
    const el = aboutRef.current;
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

    return () => observer.disconnect(); // 🔥 ใช้อันนี้แทน unobserve ง่ายกว่า
  }, []);


  return (
    <section className="about" ref={aboutRef}>
      <div className="container">
        <div className="about-con">

          {/* รูป */}
          <div className="about-img">
            <img 
              src={seaimg}
              alt="about"
            />
          </div>

          {/* ข้อความ */}
          <div className="about-text">

            {/* 🔥 Title + Icon */}
            <div className="about-title">
              <h2>
                <span className="about-word">About Me</span>
              </h2>

              <div className="about-icons">
                <a href={SOCIAL_LINKS.youtube} target="_blank"><i className="fa-brands fa-youtube"></i></a>
                <a href={SOCIAL_LINKS.instagram} target="_blank"><i className="fa-brands fa-instagram"></i></a>
                <a href={SOCIAL_LINKS.facebook} target="_blank"><i className="fa-brands fa-facebook"></i></a>
                <a href={SOCIAL_LINKS.github} target="_blank"><i className="fa-brands fa-github"></i></a>
              </div>
            </div>

            {/* เนื้อหา */}
            <p>
              ผมชื่อกิตติกานต์ ธนาคุณ (ซี) อายุ 17 ปี ปัจจุบันกำลังศึกษาอยู่ที่โรงเรียนพระโขนงพิทยาลัย 
              ผมเริ่มสนใจด้านการพัฒนาเว็บไซต์ (Frontend Development) จากความชอบในการออกแบบและการสร้างสิ่งใหม่ ๆ ด้วยตัวเอง
              <br /><br />

              ผมชอบการเปลี่ยนไอเดียให้กลายเป็นผลงานที่จับต้องได้ ไม่ว่าจะเป็นการออกแบบ UI หรือการเขียนโค้ดให้เว็บสามารถใช้งานได้จริง 
              ตลอดเวลาที่ผ่านมา ผมพยายามพัฒนาทักษะของตัวเองอย่างต่อเนื่อง ทั้ง HTML, CSS, JavaScript และ React
              <br /><br />

              นอกจากด้านการเขียนโค้ด ผมยังสนใจด้านดนตรีและการเขียนเพลง ซึ่งช่วยให้ผมมีมุมมองด้านความคิดสร้างสรรค์มากขึ้น 
              ผมเชื่อว่าการผสมผสานระหว่างความคิดสร้างสรรค์และทักษะด้านเทคนิค จะช่วยให้ผมสามารถสร้างผลงานที่มีเอกลักษณ์ได้
              <br /><br />

              เป้าหมายของผมคือการพัฒนาตัวเองให้เป็น Frontend Developer ที่สามารถสร้างประสบการณ์การใช้งานที่ดีให้กับผู้ใช้ 
              และในอนาคต ผมอยากมีโอกาสทำงานในสายนี้อย่างจริงจัง พร้อมทั้งพัฒนาผลงานให้ดียิ่งขึ้นไปเรื่อย ๆ
            </p>

          </div>
        </div>
      </div>
    </section>
  )
}

export default About
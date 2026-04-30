import React, { useEffect, useRef } from 'react'
import './Why.css'

function Why() {
  const whyRef = useRef(null);

  useEffect(() => {
    const el = whyRef.current;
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
    <section id="services" className='why-sec reveal' ref={whyRef}>
      <div className="container">
        <div className="why-wrapper">
          <div className="why-text">
            <h2>Services</h2>
          </div>

          <div className="why-box-wrapper">
            <div className="why">
              <i className="fa-solid fa-code"></i>
              <h3>Creative + Technical</h3>
              <p>ผสมผสานดีไซน์และโค้ด เพื่อสร้างเว็บที่สวยและใช้งานได้จริง</p>
            </div>

            <div className="why">
              <i className="fa-solid fa-pen-ruler"></i>
              <h3>Modern Design</h3>
              <p>ออกแบบ UI ให้ทันสมัย สะอาด และเข้ากับแบรนด์ของคุณ</p>
            </div>

            <div className="why">
              <i className="fa-solid fa-mobile-screen-button"></i>
              <h3>Responsive</h3>
              <p>เว็บไซต์ใช้งานได้ลื่นทุกอุปกรณ์</p>
            </div>

            <div className="why">
              <i className="fa-solid fa-bolt"></i>
              <h3>Performance</h3>
              <p>โหลดไว ลื่น ไม่มีหน่วง</p>
            </div>

            <div className="why">
              <i className="fa-solid fa-lightbulb"></i>
              <h3>Problem Solving</h3>
              <p>ช่วยคิดและพัฒนาไอเดีย</p>
            </div>

            <div className="why">
              <i className="fa-solid fa-heart"></i>
              <h3>Passion Driven</h3>
              <p>ใส่ใจในทุกรายละเอียด</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Why
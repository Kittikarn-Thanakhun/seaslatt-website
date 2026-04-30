import React, { useEffect, useRef } from 'react'
import './Contact.css'

function Contact() {
  const contactRef = useRef(null);

  useEffect(() => {
    const el = contactRef.current;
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
    <section id="contact" className="contact-sec reveal" ref={contactRef}>
      <div className="container">
        <div className="contact-wrapper">

          <div className="contact-text">
            <h2>ราคาเบามากกกก</h2>
            <h3>ปรึกษาฟรี ไม่เสียค่าใช้จ่าย</h3>
          </div>

          <div className="contact-link">

            <a 
              href="https://instagram.com/seaslatt_dev" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-instagram"></i>
              <span>Instagram: seaslatt_dev</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact
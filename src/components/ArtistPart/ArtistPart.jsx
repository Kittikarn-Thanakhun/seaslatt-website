import React, { useEffect, useRef } from 'react'
import ch from '../../assets/img/ch.PNG'
import './ArtistPart.css'
import { SOCIAL_LINKS } from '../../constants/socialLinks';

function ArtistPart() {
  const artistRef = useRef(null);

  useEffect(() => {
    const el = artistRef.current;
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
        <section className='artist reveal' ref={artistRef}>
            <div className="container">
                <div className="artist-con">
                    <div className="artist-title">
                        <h2>Artist Part</h2>
                        <a href={SOCIAL_LINKS.youtube} target="_blank"><i class="fa-solid fa-link"></i></a>
                    </div>
                    <div className="artist-img">
                        <img src={ch} alt="chImg" width="800"/>
                    </div>
                    <div className="artist-text">
                        <h3>GivedOWN</h3>
                        <p>GivedOWN คือชื่อที่ผมใช้ในสายดนตรี เป็นตัวแทนของความคิด ความรู้สึก และประสบการณ์ชีวิตที่ผมอยากถ่ายทอดผ่านเสียงเพลง 
                            ผมลงมือทำผลงานด้วยตัวเองในหลายขั้นตอน ทั้งการเขียนเนื้อเพลง อัดเสียง และพัฒนาแนวทางของตัวเองอย่างต่อเนื่อง

                            <br /><br />

                            สำหรับผม ดนตรีคือพื้นที่ที่ผมได้ทดลอง ได้นำเสนอไอเดีย และได้เข้าใจตัวเองมากขึ้นในแต่ละช่วงเวลา 
                            ทุกผลงานที่สร้างขึ้นไม่ใช่แค่เสียงเพลง แต่เป็นชิ้นส่วนของตัวตนที่ผมเลือกเล่าออกมาในแบบของผมเอง</p>
                    </div>
                </div>
            </div>
        </section>
    </div>
  )
}

export default ArtistPart
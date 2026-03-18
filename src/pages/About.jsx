import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero section for about */}
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">Biz Haqimizda</h1>
          <p className="page-subtitle">"Besh Qozon" - an'ana va lazzat uyg'unligi</p>
        </div>
      </div>

      <section className="about-content section">
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <h2 className="section-title" style={{textAlign: 'left'}}>Tariximiz</h2>
              <p>
                "Besh Qozon" osh markazi 10 yildan beri o'z mijozlariga xizmat ko'rsatib kelmoqda. 
                Bizning asosiy maqsadimiz — o'zbek xalqining faxri bo'lgan haqiqiy milliy taomlarni, xususan, 
                oshni asl retsept asosida tayyorlash va taqdim etishdir.
              </p>
              <br/>
              <p>
                Har tong quyosh chiqmasdan bizning mohir oshpazlarimiz qozonlarga o't qo'yishadi. 
                Eng sara guruch, yangi so'yilgan go'sht va shirin sabzi — bularning barchasi "Besh Qozon" oshining 
                siri hisoblanadi. Biz faqatgina taom bermaymiz, biz madaniyat ulashamiz.
              </p>
              
              <div className="stats-container">
                <div className="stat-box">
                  <h3>10+</h3>
                  <p>Yillik tajriba</p>
                </div>
                <div className="stat-box">
                  <h3>50k+</h3>
                  <p>Mamnun mijozlar</p>
                </div>
                <div className="stat-box">
                  <h3>12</h3>
                  <p>Xil taom turlari</p>
                </div>
              </div>
            </div>
            <div className="about-image-grid">
              <img 
                src="https://images.unsplash.com/photo-1590846406792-0adc7f928f1d?q=80&w=800&auto=format&fit=crop" 
                alt="Restaurant interior" 
                className="img-large"
              />
              <img 
                src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop" 
                alt="Cooking process" 
                className="img-small"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

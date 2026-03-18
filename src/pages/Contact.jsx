import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', message: '' });
    }, 4000);
  };

  return (
    <div className="contact-page">
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">Biz Bilan Aloqa</h1>
          <p className="page-subtitle">Fikr va mulohazalaringiz biz uchun muhim</p>
        </div>
      </div>

      <div className="container section">
        <div className="contact-grid">
          {/* Contact Info */}
          <div className="contact-info">
            <h2 className="section-title" style={{textAlign: 'left'}}>Ma'lumotlar</h2>
            <p className="contact-desc">
              Stol band qilish, yetkazib berish va boshqa savollar bo'yicha biz bilan quyidagi vositalar orqali bog'lanishingiz mumkin.
            </p>
            
            <div className="info-list">
              <div className="info-item">
                <div className="info-icon"><MapPin size={24} /></div>
                <div>
                  <h4>Manzil:</h4>
                  <p>Amir Temur ko'chasi 1-uy, Toshkent, O'zbekiston</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon"><Phone size={24} /></div>
                <div>
                  <h4>Telefon raqamlar:</h4>
                  <p>+998 90 123 45 67<br/>+998 71 234 56 78</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon"><Mail size={24} /></div>
                <div>
                  <h4>Elektron pochta:</h4>
                  <p>info@beshqozon.uz</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon"><Clock size={24} /></div>
                <div>
                  <h4>Ish vaqti:</h4>
                  <p>Dushanba - Yakshanba<br/>10:00 dan 23:00 gacha</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Xabar Yuborish</h3>
              {submitted && (
                <div className="form-success">
                  Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog'lanamiz.
                </div>
              )}
              <div className="form-group">
                <label>Ismingiz</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  placeholder="Ism va familiya"
                />
              </div>
              <div className="form-group">
                <label>Telefon raqam</label>
                <input 
                  type="tel" 
                  required
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  placeholder="+998 90 123 45 67"
                />
              </div>
              <div className="form-group">
                <label>Xabar</label>
                <textarea 
                  required
                  rows="4"
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  placeholder="Xabar matnini yozing..."
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-100">Yuborish</button>
            </form>
          </div>
        </div>

        {/* Google Maps Mockup */}
        <div className="map-container">
          {/* Normally an iframe. Using a styled div as a placeholder according to requirements */}
          <div className="map-placeholder">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.8872658807217!2d69.2787071154238!3d41.31115167927237!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b2931f41f23%3A0x81095e06b654b845!2sAmir%20Temur%20Square!5e0!3m2!1sen!2suz!4v1654321098765!5m2!1sen!2suz" 
              width="100%" 
              height="100%" 
              style={{border:0}} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Besh Qozon"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

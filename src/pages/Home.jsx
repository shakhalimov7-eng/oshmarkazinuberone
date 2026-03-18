import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChefHat, Clock, Award } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Haqiqiy osh — <br/>
              <span className="text-highlight">Besh qozon</span>da!
            </h1>
            <p className="hero-subtitle">
              Siz izlagan an'anaviy ta'm, mehr bilan tayyorlangan milliy taomlar. O'zbekistonning boy pazandachilik merosi endi bir joyda.
            </p>
            <div className="hero-actions">
              <Link to="/menu" className="btn btn-primary btn-large">
                Menyuni ko'rish <ArrowRight size={20} />
              </Link>
              <Link to="/order" className="btn btn-outline btn-large">
                Buyurtma berish
              </Link>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <div className="blob-bg"></div>
            <img 
              src="https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?q=80&w=1000&auto=format&fit=crop" 
              alt="O'zbek oshi" 
              className="hero-image" 
            />
            {/* National ornament overlay */}
            <div className="ornament-pattern"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features section">
        <div className="container">
          <h2 className="section-title">Nega aynan biz?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon"><ChefHat size={32} /></div>
              <h3>Mohir Oshpazlar</h3>
              <p>Yillar davomida sayqal topgan tajriba va haqiqiy ustalar qo'lidan chiqqan lazzat.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><Award size={32} /></div>
              <h3>Sifatli Mahsulotlar</h3>
              <p>Har kuni yangi so'yilgan go'sht, sarxil sabzavotlar va eng oliy navli guruch.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><Clock size={32} /></div>
              <h3>Tezkor Yetkazib Berish</h3>
              <p>Issiqligida yetib borishi uchun maxsus termopaketlarda tezkor xizmat.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Menu Promo */}
      <section className="promo section">
        <div className="container">
          <div className="promo-inner">
            <div className="promo-text">
              <h2>Maxsus Taklif!</h2>
              <p>
                Oilaviy dasturxon uchun "Besh Qozon Seti". 
                1 kg to'y oshi, 4 ta norin porsiya, 2 ta salat va 2 litr sharbat.
              </p>
              <h3 className="promo-price">Siz uchun maxsus narx: <span>250,000 so'm</span></h3>
              <Link to="/order" className="btn btn-primary mt-4">Hozir buyurtma berish</Link>
            </div>
            <div className="promo-image-box">
              <img 
                src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=1000&auto=format&fit=crop" 
                alt="Milliy taomlar" 
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

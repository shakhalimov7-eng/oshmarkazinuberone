import React from 'react';
import { Star, MessageCircle } from 'lucide-react';
import './Testimonials.css';

const reviews = [
  {
    id: 1,
    name: "Akmal Rustamov",
    role: "Tadbirkor",
    rating: 5,
    text: "Toshkentdagi eng zo'r osh! Mehmonlarimni tez-tez shu yerga olib kelaman. Xizmat ko'rsatish darajasi ham, taomlar sifati ham a'lo darajada.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Malika Tursunova",
    role: "O'qituvchi",
    rating: 5,
    text: "Besh Qozon seti oilaviy bayramlarimizning ajralmas qismiga aylangan. Yetkazib berish xizmati juda tez ishlaydi, osh har doim issiqligida yetib keladi.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Javohir Qosimov",
    role: "Talaba",
    rating: 4,
    text: "Talabalar uchun biroz qimmat tuyulishi mumkin, lekin ta'mini ko'rgandan keyin bunga arziydi deb o'ylaysiz. Ayniqsa achchiq-chuchugi juda zo'r!",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Dilnoza Olimova",
    role: "Blogger",
    rating: 5,
    text: "Faqatgina taomlar emas, balki restoran interyeri ham milliy ruhda juda chiroyli bezatilgan. Rasmga tushish uchun ideal joy.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop"
  }
];

const Testimonials = () => {
  return (
    <div className="testimonials-page">
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">Mijozlar Fikri</h1>
          <p className="page-subtitle">Sizning samimiy fikrlaringiz bizni yanada o'sishga undaydi</p>
        </div>
      </div>

      <div className="container section">
        <div className="testimonials-grid">
          {reviews.map(review => (
            <div key={review.id} className="review-card">
              <div className="review-header">
                <img src={review.image} alt={review.name} className="reviewer-img" />
                <div className="reviewer-info">
                  <h4>{review.name}</h4>
                  <span>{review.role}</span>
                  <div className="rating">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={16} 
                        className={i < review.rating ? "star-filled" : "star-empty"} 
                      />
                    ))}
                  </div>
                </div>
                <MessageCircle className="quote-icon" size={32} />
              </div>
              <p className="review-text">"{review.text}"</p>
            </div>
          ))}
        </div>

        <div className="leave-review-cta text-center mt-5">
          <h2 className="mb-3">Siz ham o'z fikringizni qoldiring</h2>
          <p className="mb-4">Bizning xizmatlarimizdan foydalangan bo'lsangiz, albatta o'z izohingizni yozib qoldiring.</p>
          <a href="/contact" className="btn btn-primary">Fikr qoldirish</a>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;

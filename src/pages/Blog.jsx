import React from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Blog.css';

const posts = [
  {
    id: 1,
    title: "Haqiqiy to'y oshining 5 ta eng katta siri",
    excerpt: "Nima uchun to'yxonalardagi osh uydagidek chiqmaydi? Oshpazlarimizning yillar davomida to'plagan tajribalari bilan o'rtoqlashamiz.",
    image: "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?q=80&w=600&auto=format&fit=crop",
    date: "15 Mart, 2026",
    author: "Bosh Oshpaz"
  },
  {
    id: 2,
    title: "O'zbek milliy pichoqlari va ularning turlari",
    excerpt: "Chust pichoqlari, Shahrixon pichoqlari. Go'sht va sabzavot to'g'rash uchun qanday pichoq tanlash kerak?",
    image: "https://images.unsplash.com/photo-1590846406792-0adc7f928f1d?q=80&w=600&auto=format&fit=crop",
    date: "10 Mart, 2026",
    author: "Besh Qozon Ma'muriyati"
  },
  {
    id: 3,
    title: "Ziravorlar falsafasi: Zira va Murch",
    excerpt: "Ziravorlar taom ta'mini qanday o'zgartiradi? O'zbek oshxonasida eng ko'p ishlatiladigan ziravorlar tarixi va tibbiy xususiyatlari.",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=600&auto=format&fit=crop",
    date: "5 Mart, 2026",
    author: "Ziravor ustasi"
  }
];

const Blog = () => {
  return (
    <div className="blog-page">
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">Blog va Maqolalar</h1>
          <p className="page-subtitle">O'zbek oshxonasi sirlari va yangiliklari</p>
        </div>
      </div>

      <div className="container section">
        <div className="blog-grid">
          {posts.map(post => (
            <article key={post.id} className="blog-card">
              <div className="blog-img" style={{backgroundImage: `url(${post.image})`}}></div>
              <div className="blog-content">
                <div className="blog-meta">
                  <span className="meta-item"><Calendar size={14} /> {post.date}</span>
                  <span className="meta-item"><User size={14} /> {post.author}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <Link to="#" className="read-more">
                  Batafsil o'qish <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;

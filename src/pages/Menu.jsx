import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Search, Plus, Check } from 'lucide-react';
import './Menu.css';

const menuItems = [
  { id: 1, name: "Besh qozon oshi (To'y oshi)", category: "osh", price: 35000, desc: "Lazer guruch, no'xat, mayiz, qo'y go'shti, bedana tuxumi", img: "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?q=80&w=500&auto=format&fit=crop" },
  { id: 2, name: "Choyxona oshi", category: "osh", price: 32000, desc: "Devzira guruch, qizil sabzi, sarimsoqpiyoz, dumba", img: "https://images.unsplash.com/photo-1590846406792-0adc7f928f1d?q=80&w=500&auto=format&fit=crop" },
  { id: 3, name: "Zog'ora osh", category: "osh", price: 38000, desc: "Maxsus qora guruchli, an'anaviy retsept", img: "https://images.unsplash.com/photo-1627366423405-1a84c3c33fd9?q=80&w=500&auto=format&fit=crop" },
  { id: 4, name: "Achchiq-chuchuk", category: "salat", price: 12000, desc: "Pomidor, piyoz, achchiq qalampir, rayhon", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=500&auto=format&fit=crop" },
  { id: 5, name: "Suzma", category: "salat", price: 10000, desc: "Qatiqdan tayyorlangan maxsus suzma", img: "https://images.unsplash.com/photo-1582103444081-b586c2e361fa?q=80&w=500&auto=format&fit=crop" },
  { id: 6, name: "Chakka", category: "salat", price: 12000, desc: "Yashil o'tlar qo'shilgan an'anaviy chakka", img: "https://images.unsplash.com/photo-1546793665-c74683f339c1?q=80&w=500&auto=format&fit=crop" },
  { id: 7, name: "Qora choy (Limonli)", category: "ichimlik", price: 5000, desc: "Toza bargli choy limon bo'laklari bilan", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=500&auto=format&fit=crop" },
  { id: 8, name: "Ko'k choy (#95)", category: "ichimlik", price: 5000, desc: "Xitoyning eng sara ko'k choyi", img: "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?q=80&w=500&auto=format&fit=crop" },
  { id: 9, name: "Ayron", category: "ichimlik", price: 7000, desc: "Muzdek va chanqoqbosti ayron", img: "https://plus.unsplash.com/premium_photo-1663045667357-110fccd2f1bf?q=80&w=500&auto=format&fit=crop" },
  { id: 10, name: "Chak-chak", category: "desert", price: 20000, desc: "Asalli va yong'oqli milliy shirinlik", img: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?q=80&w=500&auto=format&fit=crop" },
  { id: 11, name: "Pahlava", category: "desert", price: 25000, desc: "Yong'oq va asal yordamida tayyorlangan xamirli shirinlik", img: "https://images.unsplash.com/photo-1586027961917-009d7ddcdbb4?q=80&w=500&auto=format&fit=crop" }
];

const categories = [
  { id: 'barchasi', label: 'Barcha Taomlar' },
  { id: 'osh', label: 'Osh Turlari' },
  { id: 'salat', label: 'Salatlar' },
  { id: 'ichimlik', label: 'Ichimliklar' },
  { id: 'desert', label: 'Desertlar' },
];

const Menu = () => {
  const { addToCart, cart } = useCart();
  const [activeCategory, setActiveCategory] = useState('barchasi');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = activeCategory === 'barchasi' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const inCart = (id) => {
    return cart.some(item => item.id === id);
  };

  return (
    <div className="menu-page">
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">Menyu</h1>
          <p className="page-subtitle">Siz yoqtirgan ta'mlar bitta joyda</p>
        </div>
      </div>

      <div className="menu-controls container section">
        <div className="search-bar">
          <Search className="search-icon" size={20} />
          <input 
            type="text" 
            placeholder="Taom qidirish..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="category-tabs">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`cat-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="menu-grid container section" style={{paddingTop: 0}}>
        {filteredItems.length === 0 ? (
          <div className="empty-state">
            <p>Siz qidirgan taom topilmadi. Boshqa so'z bilan izlab ko'ring.</p>
          </div>
        ) : (
          filteredItems.map(item => (
            <div key={item.id} className="menu-card">
              <div className="menu-card-img" style={{backgroundImage: `url(${item.img})`}}></div>
              <div className="menu-card-content">
                <div className="menu-card-header">
                  <h3>{item.name}</h3>
                  <span className="menu-price">{item.price.toLocaleString()} so'm</span>
                </div>
                <p className="menu-desc">{item.desc}</p>
                <button 
                  className={`btn ${inCart(item.id) ? 'btn-outline' : 'btn-primary'} add-to-cart`}
                  onClick={() => addToCart(item)}
                >
                  {inCart(item.id) ? <><Check size={18}/> Savatchada</> : <><Plus size={18}/> Qo'shish</>}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Menu;

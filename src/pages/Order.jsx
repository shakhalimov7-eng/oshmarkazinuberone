import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowLeft, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Order.css';

const Order = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const [formData, setFormData] = useState({ name: '', phone: '', address: '' });
  const [orderSuccess, setOrderSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    
    // In a real app, send to backend here
    setTimeout(() => {
      setOrderSuccess(true);
      clearCart();
    }, 1000);
  };

  if (orderSuccess) {
    return (
      <div className="container section success-state">
        <div className="success-icon-wrapper">
          <CheckCircle size={80} className="success-icon" />
        </div>
        <h2>Buyurtmangiz qabul qilindi!</h2>
        <p>Hurmatli {formData.name}, buyurtmangiz tez orada yetkazib beriladi.</p>
        <p className="success-meta">Operatorimiz siz bilan tez orada bog'lanadi.</p>
        <Link to="/" className="btn btn-primary mt-4">Bosh sahifaga qaytish</Link>
      </div>
    );
  }

  return (
    <div className="order-page container section">
      <h1 className="section-title">Buyurtma berish</h1>
      
      <div className="order-grid">
        {/* Cart Review */}
        <div className="cart-section">
          <h2 className="subsection-title">Savatcha ({cart.length} ta e'lon)</h2>
          
          {cart.length === 0 ? (
            <div className="empty-cart">
              <p>Savatchangiz bo'sh. Taomlarni menyudan tanlang.</p>
              <Link to="/menu" className="btn btn-outline mt-4">Menyuga o'tish</Link>
            </div>
          ) : (
            <div className="cart-items">
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-img" style={{backgroundImage: `url(${item.img})`}}></div>
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    <p className="item-price">{item.price.toLocaleString()} so'm</p>
                  </div>
                  <div className="cart-item-actions">
                    <div className="quantity-controls">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                        <Minus size={16} />
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                        <Plus size={16} />
                      </button>
                    </div>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              ))}
              
              <div className="cart-summary">
                <div className="summary-row">
                  <span>Jami summa:</span>
                  <span className="total-price">{cartTotal.toLocaleString()} so'm</span>
                </div>
                <div className="summary-row">
                  <span>Yetkazib berish:</span>
                  <span className="delivery-price">Bepul</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Checkout Form */}
        <div className="checkout-section">
          <h2 className="subsection-title">Ma'lumotlar</h2>
          <form className="checkout-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Ism va familiya</label>
              <input 
                type="text" 
                name="name" 
                required 
                placeholder="Masalan: Sardor Aliyev"
                value={formData.name}
                onChange={handleInputChange}
              />
            </div>
            
            <div className="form-group">
              <label>Telefon raqam</label>
              <input 
                type="tel" 
                name="phone" 
                required 
                placeholder="+998 90 123 45 67"
                value={formData.phone}
                onChange={handleInputChange}
              />
            </div>
            
            <div className="form-group">
              <label>Manzil</label>
              <textarea 
                name="address" 
                required 
                rows="3" 
                placeholder="Tuman, ko'cha, uy raqami va mo'ljal"
                value={formData.address}
                onChange={handleInputChange}
              ></textarea>
            </div>
            
            <button 
              type="submit" 
              className="btn btn-primary submit-btn" 
              disabled={cart.length === 0}
            >
              Tasdiqlash va Buyurtma berish
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Order;

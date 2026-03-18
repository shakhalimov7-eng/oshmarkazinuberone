import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import './FAQ.css';

const faqs = [
  {
    question: "Yetkazib berish xizmati qanday ishlaydi?",
    answer: "Biz Toshkent shahri bo'ylab yetkazib beramiz. Buyurtma berilgandan so'ng, taomlar 45-60 daqiqa ichida yetib boradi. 200,000 so'mdan yuqori xaridlar uchun yetkazib berish bepul."
  },
  {
    question: "Oshni qancha vaqt oldin buyurtma qilish kerak?",
    answer: "Kichik buyurtmalar (1-5 porsiya) uchun 1 soat oldin buyurtma berish yetarli. Katta tadbirlar yoki ko'p miqdorda (masalan 10 porsiyadan ortiq) buyurtmalar uchun kamida 1 kun oldin xabar berishingizni so'raymiz."
  },
  {
    question: "Sizlarda faqat paxta yog'ida osh qilinadimi?",
    answer: "Asosan an'anaviy paxta yog'i va dumba moyidan foydalanamiz. Lekin mijoz xohishiga qarab alohida buyurtmalar uchun zig'ir yog'i yoki semichka yog'ida ham tayyorlab bera olamiz."
  },
  {
    question: "To'lov turlari qanday?",
    answer: "Siz Naqd pul, Click, Payme va Uzcard/Humo plastik kartalari orqali to'lovlarni amalga oshirishingiz mumkin. Kuryerlarimizda terminal mavjud."
  },
  {
    question: "Ish vaqtingiz qanday?",
    answer: "Biz har kuni, dam olish kunlarisiz ishlaymiz. Osh markazimiz soat 10:00 dan 23:00 gacha ochiq. Lekin birinchi qozon oshi soat 11:30 larda tayyor bo'ladi."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <div className="faq-page">
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">Ko'p So'raladigan Savollar</h1>
          <p className="page-subtitle">Sizni qiziqtirgan savollarga tezkor javoblar</p>
        </div>
      </div>

      <div className="container section faq-container">
        <div className="accordion">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`accordion-item ${openIndex === index ? 'open' : ''}`}
            >
              <button 
                className="accordion-header" 
                onClick={() => toggleAccordion(index)}
              >
                <span>{faq.question}</span>
                {openIndex === index ? <ChevronUp className="acc-icon" /> : <ChevronDown className="acc-icon" />}
              </button>
              <div className="accordion-content">
                <div className="accordion-body">
                  <p>{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="faq-more-help text-center mt-5">
          <p>Savollaringizga javob topaolmadingizmi?</p>
          <a href="/contact" className="btn btn-outline mt-3">Biz bilan bog'laning</a>
        </div>
      </div>
    </div>
  );
};

export default FAQ;

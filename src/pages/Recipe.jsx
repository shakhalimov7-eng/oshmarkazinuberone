import React from 'react';
import { Clock, Users, Flame, ChefHat } from 'lucide-react';
import './Recipe.css';

const Recipe = () => {
  return (
    <div className="recipe-page">
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">Haqiqiy To'y Oshi Retsepti</h1>
          <p className="page-subtitle">Uy sharoitida professional darajada tayyorlash sirlari</p>
        </div>
      </div>

      <div className="container section recipe-container">
        {/* Main Image */}
        <div className="recipe-hero-image">
          <img 
            src="https://images.unsplash.com/photo-1590846406792-0adc7f928f1d?q=80&w=1200&auto=format&fit=crop" 
            alt="Osh tayyorlash jarayoni" 
          />
        </div>

        {/* Recipe Meta Info */}
        <div className="recipe-meta">
          <div className="meta-item">
            <Clock className="meta-icon" />
            <div>
              <span className="meta-label">Tayyorlash vaqti</span>
              <span className="meta-value">2.5 soat</span>
            </div>
          </div>
          <div className="meta-item">
            <Users className="meta-icon" />
            <div>
              <span className="meta-label">Porsiya</span>
              <span className="meta-value">6-8 kishi</span>
            </div>
          </div>
          <div className="meta-item">
            <Flame className="meta-icon" />
            <div>
              <span className="meta-label">Qiyinchilik</span>
              <span className="meta-value">O'rtacha</span>
            </div>
          </div>
          <div className="meta-item">
            <ChefHat className="meta-icon" />
            <div>
              <span className="meta-label">Muallif</span>
              <span className="meta-value">Besh Qozon Bosh oshpazi</span>
            </div>
          </div>
        </div>

        <div className="recipe-grid">
          {/* Ingredients Sidebar */}
          <div className="ingredients-panel">
            <h3>Kerakli Masalliqlar</h3>
            <ul className="ingredients-list">
              <li>
                <span className="ing-name">Lazer guruch</span>
                <span className="ing-amount">1 kg</span>
              </li>
              <li>
                <span className="ing-name">Qo'y go'shti (yoki mol go'shti)</span>
                <span className="ing-amount">1 kg</span>
              </li>
              <li>
                <span className="ing-name">Sabzi (sariq va qizil)</span>
                <span className="ing-amount">1 kg</span>
              </li>
              <li>
                <span className="ing-name">Piyoz</span>
                <span className="ing-amount">300 g</span>
              </li>
              <li>
                <span className="ing-name">O'simlik yog'i (paxta yog'i tavsiya etiladi)</span>
                <span className="ing-amount">300 ml</span>
              </li>
              <li>
                <span className="ing-name">No'xat (ivigilgan)</span>
                <span className="ing-amount">100 g</span>
              </li>
              <li>
                <span className="ing-name">Mayiz</span>
                <span className="ing-amount">50 g</span>
              </li>
              <li>
                <span className="ing-name">Zira, murch, tuz</span>
                <span className="ing-amount">Ta'bga ko'ra</span>
              </li>
            </ul>
            
            <div className="chef-tip">
              <h4>💡 Oshpaz maslahati</h4>
              <p>Guruchni kamida 1 soat oldin iliq suvda, bir chimdim tuz bilan ivitib qo'ying. Bu uning bo'linib ketmasligini va chiroyli pishishini ta'minlaydi.</p>
            </div>
          </div>

          {/* Cooking Steps */}
          <div className="steps-panel">
            <h3>Tayyorlash Bosqichlari</h3>
            
            <div className="step-item">
              <div className="step-number">1</div>
              <div className="step-content">
                <h4>Masalliqlarni tayyorlash</h4>
                <p>Go'shtni o'rtacha bo'laklarga bo'ling. Piyozni yarim halqa shaklida to'g'rang. Sabzini ingichka somoncha shaklida (qalinligi 3-4 mm) to'g'rab oling.</p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">2</div>
              <div className="step-content">
                <h4>Qovurish sirlari</h4>
                <p>Qozonni qizdirib, yog'ni soling. Yog' oq tutun chiqarguncha qizdirilgach, go'shtni solib qizarguncha qovuring. Keyin piyozni qo'shib, tilla rangga kirguncha qovurishda davom eting.</p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">3</div>
              <div className="step-content">
                <h4>Zirvak tayyorlash</h4>
                <p>To'g'ralgan sabzini qozonga soling. Sabzi biroz so'ligach, zira va tuz qo'shing. Ustidan qaynoq suv quying (masalliqlar ustini yopguncha). Ivitilgan no'xatni ham shu bosqichda qo'shib, olovni pastlatib, 40-50 daqiqa mildiratib qaynatib qo'ying.</p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">4</div>
              <div className="step-content">
                <h4>Guruchni solish</h4>
                <p>Zirvak tayyor bo'lgach (suvi ancha kamayib, sabzi yumshagach), ivitilgan va yuvilgan guruchni soling. Guruch ustidan yana qaynoq suv quying (guruchdan taxminan 1.5 - 2 sm tepada bo'lishi kerak). Olovni baland qilib, suv tortilishini kuting.</p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">5</div>
              <div className="step-content">
                <h4>Damini yedirish</h4>
                <p>Suv to'liq tortilgach, guruchni qozon o'rtasiga gumbaz qilib to'plang. Cho'p yordamida bir nechta teshikchalar qiling. Qozon qopqog'ini yopib, eng past olovda 20-25 daqiqa dimlab qo'ying.</p>
              </div>
            </div>
            
            <div className="step-item">
              <div className="step-number">6</div>
              <div className="step-content">
                <h4>Dasturxonga tortish</h4>
                <p>Osh tayyor bo'lgach, uni yaxshilab aralashtiring. Katta laganga chiroyli qilib suzib, yoniga achchiq-chuchuk salati bilan torting. Yoqimli ishtaha!</p>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recipe;

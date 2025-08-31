import React, { useState } from "react";
import LogoIntro from './components/LogoIntro';
import Menu from './components/Menu';
import SectionBox from './components/SectionBox';
import './styles/SectionBox.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone } from '@fortawesome/free-solid-svg-icons';
import { faTelegram, faInstagram } from '@fortawesome/free-brands-svg-icons';

export default function App() {
  const [phase, setPhase] = useState('logo');
  const [active, setActive] = useState(null);
  const [modalImg, setModalImg] = useState(null);

  const works = [
    "/images/1.jpg","/images/2-1.jpg","/images/2-2.jpg","/images/3.jpg",
    "/images/4.jpg","/images/5.jpg","/images/6.jpg","/images/7.gif",
    "/images/8.jpg","/images/9-1.jpg","/images/9-2.jpg","/images/9-3.jpg",
    "/images/10.jpg","/images/11.jpg","/images/12.jpg","/images/13.jpg",
    "/images/14.jpg","/images/15.jpg","/images/16.jpg","/images/17.jpg",
    "/images/18.jpg","/images/19.jpg","/images/20.jpg","/images/21.jpg"
  ];

  const renderSectionContent = (name) => {
    switch(name) {
      case "معرفی":
        return (
          <div className="section-content">
            <p>سلام! من صادق آخرتی هستم.</p>
            <p>بیش از ۴ ساله در حوزه طراحی گرافیک فعالیت می‌کنم و در این مدت روی پروژه‌های مختلف کار کردم.</p>
            <p>تخصص من طراحی سوشال مدیا هست؛ جایی که سعی می‌کنم با نگاه خلاقانه و متفاوت،
               طرح‌هایی بسازم که هم زیبا باشن و هم توجه مخاطب رو جلب کنن.</p>
            <p>به نرم‌افزارهای فتوشاپ و ایلاستریتور مسلط هستم و همیشه
               در حال یادگیری چیزای جدیدم تا بتونم کیفیت کارهامو بالاتر ببرم.</p>
            <p>هدفم اینه که طراحی‌هام به رشد پیج‌ها، برندها و کسب‌وکارها
               کمک کنه و هر پروژه یه هویت منحصربه‌فرد داشته باشه.</p>
          </div>
        );
      case "خدمات":
        return (
          <div className="section-content">
            <p>
              من به عنوان یک طراح سوشال مدیا، خدمات متنوعی ارائه می‌دم تا 
              حضور برندها و افراد در فضای آنلاین حرفه‌ای‌تر و تاثیرگذارتر باشه:
              هر پروژه رو با توجه به نیاز مخاطب و از یک مسیر خلاقانه پیش
               می‌برم تا طرح نهایی هم زیبا باشه و هم کارایی بالایی داشته باشه.
            </p>
            <ul>
              <li>🎨 طراحی بنر سایت</li>
              <li>🎬 طراحی تامنیل، چنل آرت و پروفایل یوتیوب</li>
              <li>📱 طراحی پروفایل، کاور ریلز و بنر استوری اینستاگرام</li>
              <li>🎧 طراحی کاور پادکست</li>
              <li>💼 طراحی پست و هدر لینکدین</li>
              <li>💬 مشاوره تخصصی</li>
            </ul>
          </div>
        );
      case "نمونه‌کارها":
        return (
          <div className="section-content">
            <div className="works-grid-section">
              {works.map((img, i) => (
                <div key={i} className="work-item">
                  <img src={img} alt={`نمونه کار ${i + 1}`} />
                  <button className="see-more" onClick={() => setModalImg(img)}>جزییات</button>
                </div>
              ))}
            </div>
          </div>
        );
        case "ارتباط با ما":
          return (
            <div className="section-content">
              <p>خوشحال می‌شویم از شما بشنویم</p>
              <p>اگر سوالی دارید یا پیشنهادی برای بهتر شدن کارهایمان،
                 در هر زمان با ما در ارتباط باشید. ما مشتاقانه شنوای نظرات و تجربیات شما هستیم.</p>
              <p><FontAwesomeIcon icon={faPhone} />: 98-9380532552</p>
              <p><FontAwesomeIcon icon={faTelegram} />: Jatarhi_artwork</p>
              <p><FontAwesomeIcon icon={faInstagram} />: Jatarhi_artwork</p>
            </div>
          );
      default:
        return <div className="section-content"><p>محتوایی وجود ندارد.</p></div>;
    }
  };

  return (
    <div className="app" dir="rtl">
      {phase === 'logo' && <LogoIntro onEnd={() => setPhase('menu')} />}
      {(phase === 'menu' || phase === 'section') && (
        <div className="main-stage">
          {phase === 'menu' && (
            <Menu onSelect={(name) => {
              setActive(name);
              setPhase('section');
            }} />
          )}
          {phase === 'section' && (
            <SectionBox
              onClose={() => {
                setActive(null);
                setPhase('menu');
                setModalImg(null);
              }}
              modalImg={modalImg}
              setModalImg={setModalImg}
            >
              {renderSectionContent(active)}
            </SectionBox>
          )}
        </div>
      )}
    </div>
  );
}

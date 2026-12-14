import React, { useState } from 'react';
import { Award, ShieldCheck, HeartHandshake, MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
import { CLINIC_ADVANTAGES, CLINIC_INFO, PRICE_CATEGORIES } from '../data/clinicData';

interface PriceAndAboutSectionProps {
  onOpenAppointment: (preset?: string) => void;
}

const ADVANTAGE_ICONS = [Award, ShieldCheck, HeartHandshake, MapPin];

export const PriceAndAboutSection: React.FC<PriceAndAboutSectionProps> = ({
  onOpenAppointment,
}) => {
  const [activeTab, setActiveTab] = useState(PRICE_CATEGORIES[0].id);
  const currentCategory =
    PRICE_CATEGORIES.find((cat) => cat.id === activeTab) ?? PRICE_CATEGORIES[0];

  return (
    <>
      <section id="about" className="section-block section-block-soft">
        <div className="container">
          <div className="section-header-row">
            <h2 className="section-title">О клинике ортодонта Майоровой</h2>
            <div className="section-rule" aria-hidden="true" />
          </div>

          <div className="advantages-grid">
            {CLINIC_ADVANTAGES.map((item, index) => {
              const IconComp = ADVANTAGE_ICONS[index];
              return (
                <div key={item.title} className="advantage-card">
                  <div className="advantage-icon-box">
                    <IconComp size={20} />
                  </div>
                  <h3 className="advantage-title">{item.title}</h3>
                  <p className="advantage-text">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="prices" className="section-block">
        <div className="container">
          <div className="section-header-row">
            <h2 className="section-title">Прайс-лист</h2>
            <div className="section-rule" aria-hidden="true" />
          </div>

          <div className="price-tabs" role="tablist">
            {PRICE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={cat.id === activeTab}
                className={`price-tab ${cat.id === activeTab ? 'active' : ''}`}
                onClick={() => setActiveTab(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="price-card">
            {currentCategory.items.map((item) => (
              <div key={item.name} className="price-row">
                <div>
                  <span className="price-name">{item.name}</span>
                  {item.note && <span className="price-note">{item.note}</span>}
                </div>
                <div className="price-right">
                  <span className="price-val">{item.price}</span>
                  <button
                    type="button"
                    className="btn-pill btn-teal"
                    style={{ padding: '7px 14px', fontSize: 12 }}
                    onClick={() => onOpenAppointment(item.name)}
                  >
                    Записаться
                  </button>
                </div>
              </div>
            ))}
          </div>
          <p className="price-disclaimer">
            * Указаны ориентировочные цены. Точный план коррекции прикуса и стоимость лечения
            составляются врачом после осмотра и 3D-диагностики.
          </p>
        </div>
      </section>

      <section id="contacts" className="section-block section-block-soft">
        <div className="container">
          <div className="section-header-row">
            <h2 className="section-title">Контакты и запись</h2>
            <div className="section-rule" aria-hidden="true" />
          </div>

          <div className="contacts-grid">
            <div className="contact-card">
              <h3 style={{ margin: 0, fontSize: 19, fontWeight: 700, color: 'var(--navy)' }}>
                {CLINIC_INFO.fullName}
              </h3>
              <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--text-muted)' }}>
                Центр ортодонтической и эстетической стоматологии в Ярославле.
              </p>

              <div className="contact-list">
                <div className="contact-row">
                  <div className="contact-row-icon">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="contact-label">Адрес клиники</span>
                    <span className="contact-main">{CLINIC_INFO.fullAddress}</span>
                  </div>
                </div>

                <div className="contact-row">
                  <div className="contact-row-icon">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="contact-label">Телефоны для записи</span>
                    <a href={CLINIC_INFO.phoneHref} className="contact-main">
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                    <a
                      href={CLINIC_INFO.phoneSecondHref}
                      style={{ fontSize: 13, color: 'var(--text-muted)', display: 'block' }}
                    >
                      {CLINIC_INFO.phoneSecondDisplay}
                    </a>
                  </div>
                </div>

                <div className="contact-row">
                  <div className="contact-row-icon">
                    <Clock size={18} />
                  </div>
                  <div>
                    <span className="contact-label">Режим работы</span>
                    <span className="contact-main">{CLINIC_INFO.hoursShort}</span>
                  </div>
                </div>

                <div className="contact-row">
                  <div className="contact-row-icon">
                    <ExternalLink size={17} />
                  </div>
                  <div>
                    <span className="contact-label">ВКонтакте · Instagram · Taplink</span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                      <a
                        href={CLINIC_INFO.vkUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="contact-main"
                        style={{ color: 'var(--teal-dark)' }}
                      >
                        {CLINIC_INFO.vkHandle}
                      </a>
                      <a
                        href={CLINIC_INFO.taplinkUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="contact-main"
                        style={{ color: 'var(--pink)' }}
                      >
                        {CLINIC_INFO.taplinkHandle}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="promo-card">
              <div>
                <span className="promo-pill">
                  <Award size={14} /> {CLINIC_INFO.award}
                </span>
                <h3 className="promo-title">Консультация ортодонта и 3D-сканирование улыбки</h3>
                <p className="promo-text">
                  Подробный разбор вашего прикуса, сравнение брекетов и элайнеров, прозрачный план
                  лечения для взрослых и детей.
                </p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <button
                  type="button"
                  className="btn-pill btn-pink"
                  onClick={() => onOpenAppointment('Консультация ортодонта')}
                >
                  Записаться на консультацию
                </button>
                <a
                  href={CLINIC_INFO.taplinkUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-pill"
                  style={{
                    background: 'rgba(255,255,255,0.16)',
                    color: '#ffffff',
                    borderColor: 'rgba(255,255,255,0.35)',
                  }}
                >
                  Онлайн-ссылки Taplink
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

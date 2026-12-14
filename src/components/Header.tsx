import React, { useState } from 'react';
import { MapPin, Phone, Plus, Menu, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface HeaderProps {
  activeSection: string;
  onOpenCallback: () => void;
  onOpenAppointment: (preset?: string) => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Главная', href: '#home' },
  { id: 'about', label: 'О клинике', href: '#about' },
  { id: 'services', label: 'Услуги', href: '#services' },
  { id: 'doctors', label: 'Врачи', href: '#doctors' },
  { id: 'prices', label: 'Прайс-лист', href: '#prices' },
  { id: 'contacts', label: 'Контакты', href: '#contacts' },
];

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onOpenCallback,
  onOpenAppointment,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-top">
        <div className="container">
          <div className="header-top-inner">
            <a href="#home" className="brand-link" aria-label={CLINIC_INFO.fullName}>
              <span className="brand-logo-circle">
                <img
                  src="/images/logo-mayorova.jpg"
                  alt="Логотип Клиники ортодонта Майоровой"
                  className="brand-logo-img"
                />
              </span>
              <div>
                <span className="brand-name">{CLINIC_INFO.name}</span>
                <span className="brand-sub">{CLINIC_INFO.subtitle}</span>
              </div>
            </a>

            <div className="header-meta-group">
              <a href="#contacts" className="meta-item">
                <MapPin size={18} className="meta-icon" />
                <div>
                  <span className="meta-label">Карта проезда</span>
                  <span className="meta-value">{CLINIC_INFO.addressLine1}</span>
                  <span className="meta-value">{CLINIC_INFO.addressLine2}</span>
                </div>
              </a>

              <div className="meta-item">
                <Phone size={18} className="meta-icon" />
                <div>
                  <span className="meta-label">{CLINIC_INFO.hoursShort}</span>
                  <a href={CLINIC_INFO.phoneHref} className="meta-phone">
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                  <a
                    href={CLINIC_INFO.vkUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="meta-tg"
                  >
                    {CLINIC_INFO.vkHandle} · {CLINIC_INFO.instagramHandle}
                  </a>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Открыть меню"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      <div className="header-nav-bar">
        <div className="container">
          <div className="header-nav-inner">
            <nav className="main-nav" aria-label="Основная навигация">
              {NAV_ITEMS.map((item, idx) => (
                <React.Fragment key={item.id}>
                  <a
                    href={item.href}
                    className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                  >
                    {item.label}
                  </a>
                  {idx < NAV_ITEMS.length - 1 && <span className="nav-dot" aria-hidden="true" />}
                </React.Fragment>
              ))}
            </nav>

            <div className="header-actions">
              <button type="button" className="btn-pill btn-teal" onClick={onOpenCallback}>
                <span>Перезвоните мне</span>
                <Plus size={15} strokeWidth={2.5} />
              </button>
              <button
                type="button"
                className="btn-pill btn-pink-outline"
                onClick={() => onOpenAppointment()}
              >
                <span>Записаться на прием</span>
                <Plus size={15} strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-links">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <a href={CLINIC_INFO.phoneHref} className="meta-phone">
            {CLINIC_INFO.phoneDisplay}
          </a>
          <button
            type="button"
            className="btn-pill btn-teal"
            onClick={() => {
              setMobileOpen(false);
              onOpenCallback();
            }}
          >
            Перезвоните мне <Plus size={15} />
          </button>
          <button
            type="button"
            className="btn-pill btn-pink-outline"
            onClick={() => {
              setMobileOpen(false);
              onOpenAppointment();
            }}
          >
            Записаться на прием <Plus size={15} />
          </button>
        </div>
      </div>
    </header>
  );
};

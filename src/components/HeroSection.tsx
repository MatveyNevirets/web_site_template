import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { HERO_SLIDES } from '../data/clinicData';

interface HeroSectionProps {
  onOpenAppointment: (preset?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenAppointment }) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const slide = HERO_SLIDES[slideIdx];

  const handlePrev = () => {
    setSlideIdx((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleCta = () => {
    if (slide.ctaAction === 'services') {
      document.getElementById('prices')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    onOpenAppointment(slide.pinkTitle);
  };

  return (
    <section id="home" className="hero-section">
      <img
        src="/images/hero-photo.jpg"
        alt="Пациентка на приёме в Клинике ортодонта Майоровой в Ярославле"
        className="hero-bg-image"
      />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">
            <Star size={13} className="hero-badge-star" />
            <span>{slide.badge}</span>
          </div>

          <h1 className="hero-title-pink">{slide.pinkTitle}</h1>
          <p className="hero-title-navy">{slide.navyTitle}</p>
          <p className="hero-desc">{slide.subtitle}</p>

          <div className="hero-cta-row">
            <button type="button" className="btn-pill btn-teal hero-btn-main" onClick={handleCta}>
              {slide.ctaLabel}
            </button>

            <div className="hero-slider-controls" aria-label="Переключение предложений">
              <button
                type="button"
                className="slider-arrow"
                onClick={handlePrev}
                aria-label="Предыдущий слайд"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className="slider-arrow"
                onClick={handleNext}
                aria-label="Следующий слайд"
              >
                <ChevronRight size={16} />
              </button>
              <div className="slider-dots">
                {HERO_SLIDES.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`slider-dot ${idx === slideIdx ? 'active' : ''}`}
                    onClick={() => setSlideIdx(idx)}
                    aria-label={`Слайд ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

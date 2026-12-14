import React from 'react';
import { PRIMARY_SERVICES, PrimaryService } from '../data/clinicData';
import {
  IconBraces,
  IconKidsOrtho,
  IconWhitening,
  IconRestoration,
} from './DentalIcons';

interface ServiceCardsProps {
  onSelectService: (serviceName: string) => void;
}

const renderIcon = (id: PrimaryService['id']) => {
  switch (id) {
    case 'braces':
      return <IconBraces className="w-12 h-12" />;
    case 'kids':
      return <IconKidsOrtho className="w-12 h-12" />;
    case 'hygiene':
      return <IconWhitening className="w-12 h-12" />;
    case 'therapy':
      return <IconRestoration className="w-12 h-12" />;
  }
};

export const ServiceCards: React.FC<ServiceCardsProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="services-overlap-section">
      <div className="container">
        <div className="services-grid-4">
          {PRIMARY_SERVICES.map((service) => (
            <article
              key={service.id}
              className="service-card"
              onClick={() => onSelectService(service.title)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectService(service.title);
                }
              }}
            >
              <div className="service-card-icon">{renderIcon(service.id)}</div>
              <h2 className={`service-card-title ${service.accentTitle ? 'teal' : ''}`}>
                {service.title}
              </h2>
              <p className="service-card-desc">{service.description}</p>
              <span className="service-card-price">{service.priceFrom}</span>
            </article>
          ))}
        </div>

        <div className="services-cta-wrap">
          <a href="#prices" className="btn-pill btn-pink btn-see-all">
            Смотреть все услуги
          </a>
        </div>
      </div>
    </section>
  );
};

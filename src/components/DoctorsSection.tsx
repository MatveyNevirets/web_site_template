import React from 'react';
import { DOCTORS } from '../data/clinicData';

interface DoctorsSectionProps {
  onBookDoctor: (doctorName: string) => void;
}

export const DoctorsSection: React.FC<DoctorsSectionProps> = ({ onBookDoctor }) => {
  return (
    <section id="doctors" className="section-block">
      <div className="container">
        <div className="section-header-row">
          <h2 className="section-title">Наши врачи</h2>
          <div className="section-rule" aria-hidden="true" />
        </div>

        <div className="doctors-grid">
          {DOCTORS.map((doc) => (
            <article key={doc.id} className="doctor-card">
              <div className="doctor-avatar-ring">
                <img src={doc.image} alt={doc.name} className="doctor-avatar" loading="lazy" />
              </div>
              <span className="doctor-exp">{doc.experience}</span>
              <h3 className="doctor-name">{doc.name}</h3>
              <p className="doctor-role">{doc.role}</p>
              <p className="doctor-details">{doc.details}</p>
              <button
                type="button"
                className="btn-pill btn-pink-outline doctor-book-btn"
                onClick={() => onBookDoctor(`Приём у врача: ${doc.name}`)}
              >
                Записаться к врачу
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

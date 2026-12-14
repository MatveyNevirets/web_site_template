import React, { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { CLINIC_INFO, DOCTORS } from '../data/clinicData';

export type ModalMode = 'callback' | 'appointment' | null;

interface BookingModalProps {
  mode: ModalMode;
  presetTopic?: string;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ mode, presetTopic, onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(presetTopic || 'Консультация ортодонта');
  const [submitted, setSubmitted] = useState(false);

  if (!mode) return null;

  const isCallback = mode === 'callback';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Закрыть окно">
          <X size={18} />
        </button>

        {submitted ? (
          <div className="modal-success">
            <CheckCircle2 size={46} color="#4CC3CA" style={{ marginBottom: 10 }} />
            <h3 className="modal-title">Заявка принята!</h3>
            <p className="modal-sub" style={{ marginBottom: 18 }}>
              Администратор «{CLINIC_INFO.fullName}» перезвонит вам по номеру{' '}
              <strong>{phone}</strong>, чтобы подтвердить удобное время визита.
            </p>
            <button type="button" className="btn-pill btn-teal" onClick={onClose}>
              Отлично
            </button>
          </div>
        ) : (
          <>
            <h3 className="modal-title">
              {isCallback ? 'Заказать обратный звонок' : 'Записаться на приём'}
            </h3>
            <p className="modal-sub">
              {isCallback
                ? 'Оставьте номер — перезвоним и ответим на вопросы по лечению.'
                : 'Подберём удобное окно на консультацию или 3D-диагностику в ЖК «Волга Парк».'}
            </p>

            <form onSubmit={handleSubmit}>
              <div className="form-field">
                <label className="form-label" htmlFor="booking-name">
                  Ваше имя
                </label>
                <input
                  id="booking-name"
                  type="text"
                  className="form-control"
                  placeholder="Например, Анна"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="booking-phone">
                  Телефон
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  className="form-control"
                  placeholder="+7 (___) ___-__-__"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>

              {!isCallback && (
                <div className="form-field">
                  <label className="form-label" htmlFor="booking-topic">
                    Направление или врач
                  </label>
                  <select
                    id="booking-topic"
                    className="form-control"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  >
                    {presetTopic && <option value={presetTopic}>{presetTopic}</option>}
                    <option value="Консультация ортодонта">Консультация ортодонта</option>
                    <option value="Брекеты / элайнеры и 3D-диагностика">Брекеты / элайнеры и 3D-диагностика</option>
                    <option value="Детская ортодонтия">Детская ортодонтия</option>
                    <option value="Профессиональная гигиена">Профессиональная гигиена</option>
                    <option value="Лечение кариеса / терапия">Лечение кариеса / терапия</option>
                    {DOCTORS.map((d) => (
                      <option key={d.id} value={`Врач: ${d.name}`}>
                        Врач: {d.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <button
                type="submit"
                className={`btn-pill ${isCallback ? 'btn-teal' : 'btn-pink'}`}
                style={{ width: '100%', padding: '11px 20px', marginTop: 6 }}
              >
                {isCallback ? 'Жду звонка' : 'Отправить заявку'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

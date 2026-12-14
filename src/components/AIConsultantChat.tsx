import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, MessageCircle } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface ChatMessage {
  id: number;
  sender: 'bot' | 'user';
  text: string;
}

interface AIConsultantChatProps {
  onOpenAppointment: (preset?: string) => void;
}

const QUICK_PROMPTS = [
  'Брекеты или элайнеры?',
  'Цены и 3D-диагностика',
  'Детский ортодонт',
  'Адрес и запись',
];

function buildAiReply(input: string): string {
  const q = input.toLowerCase();

  if (/\+?\d[\d\s\-()]{7,}/.test(q)) {
    return `Спасибо! Зафиксировал ваш номер. Администратор Клиники ортодонта Майоровой свяжется с вами, чтобы подобрать удобное время.\n\nТелефон клиники: ${CLINIC_INFO.phoneDisplay}.`;
  }

  if (q.includes('брекет') || q.includes('элайнер') || q.includes('прикус')) {
    return (
      'Мы подбираем брекеты или элайнеры индивидуально после осмотра и 3D-сканирования улыбки:\n' +
      '• Консультация ортодонта — от 1 000 ₽\n' +
      '• 3D-диагностика будущего результата — от 3 000 ₽\n' +
      '• Изготовление элайнера (этап) — от 6 000 ₽\n\n' +
      'Вы рассматриваете коррекцию для себя или для ребёнка?'
    );
  }

  if (q.includes('дет') || q.includes('ребен') || q.includes('ребён') || q.includes('пластин')) {
    return (
      'Детский приём ведут Любовь Ивановна Майорова, Ирина Николаевна Караванова и Альбина Ивановна Романова.\n' +
      '• Консультация детского ортодонта — от 1 000 ₽\n' +
      '• Детская профгигиена (6–14 лет) — от 5 500 ₽\n\n' +
      'Напишите возраст ребёнка и удобный день — подскажу ближайшее окно!'
    );
  }

  if (q.includes('цен') || q.includes('стоим') || q.includes('скольк') || q.includes('прайс') || q.includes('3d') || q.includes('диагн')) {
    return (
      'Ориентировочные цены в Клинике Майоровой (Ярославль):\n' +
      '• Консультация ортодонта — от 1 000 ₽\n' +
      '• 3D-сканирование и диагностика — от 3 000 ₽\n' +
      '• Профгигиена — от 6 500 ₽ (дети от 5 500 ₽)\n' +
      '• Лечение кариеса — от 7 500 ₽\n' +
      '• Коронка E-Max — от 35 000 ₽\n\n' +
      'Записать вас на первичную консультацию?'
    );
  }

  if (q.includes('врач') || q.includes('доктор') || q.includes('майор')) {
    return (
      'Ведущие специалисты клиники:\n' +
      '• Майорова Любовь Ивановна — основатель, главврач, ортодонт (стаж 15+ лет)\n' +
      '• Караванова Ирина Николаевна — ортодонт, детский ортодонт\n' +
      '• Романова Альбина Ивановна — детский ортодонт\n' +
      '• Колмакова Дарья Сергеевна — терапевт, гигиенист\n\n' +
      'К кому вас записать?'
    );
  }

  if (q.includes('адрес') || q.includes('где') || q.includes('график') || q.includes('добрат') || q.includes('запис')) {
    return (
      `Мы находимся в Ярославле:\n${CLINIC_INFO.fullAddress}.\n\n` +
      `Приём ведётся по предварительной записи.\n` +
      `Телефон: ${CLINIC_INFO.phoneDisplay}\n` +
      `Оставьте номер прямо в чате — администратор подберёт удобное время.`
    );
  }

  if (q.includes('чистк') || q.includes('гигиен') || q.includes('отбел') || q.includes('кариес')) {
    return (
      'Профессиональная гигиена стоит от 6 500 ₽ (для детей 6–14 лет — от 5 500 ₽), лечение кариеса — от 7 500 ₽.\n' +
      'Перед установкой брекетов или элайнеров мы проводим полную подготовку в одной клинике. Хотите записаться?'
    );
  }

  return (
    'Понял вас! В Клинике ортодонта Майоровой (Ярославль, ЖК «Волга Парк») можно пройти консультацию ортодонта, 3D-сканирование улыбки, профгигиену и лечение.\n' +
    'Напишите, что интересует, или оставьте номер телефона — подберём удобное время.'
  );
}

export const AIConsultantChat: React.FC<AIConsultantChatProps> = ({ onOpenAppointment }) => {
  const [isOpen, setIsOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.innerWidth >= 960;
  });
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: 'bot',
      text: 'Здравствуйте! Я ИИ-консультант Клиники ортодонта Майоровой в Ярославле.\nПомогу выбрать брекеты или элайнеры, подскажу цены и запишу на консультацию.',
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: Date.now(),
      sender: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    window.setTimeout(() => {
      const botReply: ChatMessage = {
        id: Date.now() + 1,
        sender: 'bot',
        text: buildAiReply(trimmed),
      };
      setMessages((prev) => [...prev, botReply]);
      setIsTyping(false);
    }, 450);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <aside className="ai-chat-wrapper" aria-label="ИИ-консультант Клиники Майоровой">
      {isOpen ? (
        <div className="ai-chat-panel">
          <div className="ai-chat-header">
            <div className="ai-chat-identity">
              <div className="ai-avatar-badge">
                <Sparkles size={17} />
                <span className="ai-online-dot" aria-hidden="true" />
              </div>
              <div>
                <div className="ai-chat-title">ИИ-консультант клиники</div>
                <div className="ai-chat-status">Онлайн 24/7 · ответ за 5 сек</div>
              </div>
            </div>
            <button
              type="button"
              className="ai-chat-close"
              onClick={() => setIsOpen(false)}
              aria-label="Свернуть чат"
              title="Свернуть чат"
            >
              <X size={16} />
            </button>
          </div>

          <div className="ai-chat-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`ai-msg ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
            {isTyping && <div className="ai-typing">ИИ-консультант печатает…</div>}
            <div ref={endRef} />
          </div>

          <div className="ai-quick-chips">
            {QUICK_PROMPTS.map((chip) => (
              <button
                key={chip}
                type="button"
                className="ai-chip"
                onClick={() => sendMessage(chip)}
              >
                {chip}
              </button>
            ))}
            <button
              type="button"
              className="ai-chip"
              style={{
                background: 'var(--pink-light)',
                borderColor: 'rgba(242, 95, 154, 0.35)',
                color: 'var(--pink-dark)',
              }}
              onClick={() => onOpenAppointment('Заявка из ИИ-консультанта')}
            >
              Форма записи
            </button>
          </div>

          <form className="ai-chat-form" onSubmit={handleSubmit}>
            <input
              type="text"
              className="ai-chat-input"
              placeholder="Спросите про брекеты, цены или запись…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="ai-chat-send" aria-label="Отправить сообщение">
              <Send size={15} />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          className="ai-chat-fab"
          onClick={() => setIsOpen(true)}
          aria-label="Открыть чат с ИИ-консультантом"
        >
          <span className="ai-fab-icon">
            <MessageCircle size={18} />
            <span className="ai-online-dot" aria-hidden="true" />
          </span>
          <span className="ai-fab-text">
            <span className="ai-fab-title">ИИ-консультант</span>
            <span className="ai-fab-sub">Ответит на вопросы онлайн</span>
          </span>
        </button>
      )}
    </aside>
  );
};

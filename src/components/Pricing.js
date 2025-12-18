import React, { useState, useEffect } from 'react';
import './Pricing.css';
import { FaCheck, FaClock, FaLock } from 'react-icons/fa';

const Pricing = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 15,
    seconds: 30
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const features = [
    'Ebook Barriga Lisa em 30 Dias (PDF)',
    'Cardápios semanais completos',
    'Treinos de 20 minutos ilustrados',
    'Guia de exercícios com fotos',
    '50 receitas fit deliciosas',
    'Planilha de acompanhamento',
    'Lista de compras pronta',
    'Dicas de motivação diária',
    'Acesso imediato e vitalício',
    'Atualizações gratuitas',
    'Garantia de 30 dias',
    'Suporte por email'
  ];

  return (
    <section id="pricing" className="pricing section">
      <div className="container">
        <h2 className="section-title">
          Oferta Especial Por Tempo Limitado
        </h2>
        <p className="section-subtitle">
          Aproveite o desconto exclusivo válido apenas para hoje
        </p>

        <div className="countdown-timer">
          <FaClock className="clock-icon" />
          <div className="timer-content">
            <p className="timer-label">Esta oferta expira em:</p>
            <div className="timer-display">
              <div className="timer-box">
                <span className="timer-number">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="timer-text">Horas</span>
              </div>
              <span className="timer-separator">:</span>
              <div className="timer-box">
                <span className="timer-number">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="timer-text">Minutos</span>
              </div>
              <span className="timer-separator">:</span>
              <div className="timer-box">
                <span className="timer-number">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="timer-text">Segundos</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pricing-card">
          <div className="pricing-header">
            <span className="pricing-badge">🔥 OFERTA ESPECIAL</span>
            <h3 className="pricing-title">Barriga Lisa em 30 Dias</h3>
            <p className="pricing-subtitle">Pacote Completo + Todos os Bônus</p>
          </div>

          <div className="pricing-value">
            <div className="old-price">
              <span className="price-label">De:</span>
              <span className="price-amount strike">R$ 308,00</span>
            </div>
            <div className="new-price">
              <span className="price-label">Por apenas:</span>
              <div className="price-display">
                <span className="currency">R$</span>
                <span className="amount">97</span>
                <span className="cents">,00</span>
              </div>
            </div>
            <div className="payment-options">
              <p>à vista ou em até 12x de R$ 9,70</p>
            </div>
          </div>

          <div className="pricing-features">
            <h4>O que você vai receber:</h4>
            <ul>
              {features.map((feature, index) => (
                <li key={index}>
                  <FaCheck className="check-icon" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pricing-cta">
            <a href="https://checkout.escalepay.com/6565728" className="btn btn-primary cta-button">
              <FaLock /> GARANTIR MINHA VAGA AGORA
            </a>
            <p className="cta-note">
              🔒 Compra 100% segura e protegida<br />
              ⚡ Acesso imediato após aprovação
            </p>
          </div>

          <div className="trust-badges">
            <div className="badge">✅ Pagamento Seguro</div>
            <div className="badge">✅ Garantia 30 Dias</div>
            <div className="badge">✅ Acesso Imediato</div>
          </div>
        </div>

        <div className="urgency-footer">
          <p>
            ⚠️ <strong>ÚLTIMAS VAGAS:</strong> Apenas 23 vagas restantes com bônus inclusos. 
            Após esgotarem, o preço volta para R$ 308,00.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;

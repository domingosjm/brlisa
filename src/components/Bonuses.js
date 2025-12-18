import React from 'react';
import './Bonuses.css';
import { FaGift, FaBook, FaAppleAlt, FaChartLine } from 'react-icons/fa';

const Bonuses = () => {
  const bonuses = [
    {
      icon: <FaBook />,
      title: 'Guia de Exercícios Ilustrado',
      value: 'R$ 97,00',
      description: 'Manual completo com fotos e descrições detalhadas de cada exercício'
    },
    {
      icon: <FaAppleAlt />,
      title: '50 Receitas Fit Deliciosas',
      value: 'R$ 67,00',
      description: 'Receitas práticas e saborosas para variar seu cardápio todos os dias'
    },
    {
      icon: <FaChartLine />,
      title: 'Planilha de Acompanhamento',
      value: 'R$ 47,00',
      description: 'Sistema simples para você acompanhar sua evolução dia a dia'
    }
  ];

  return (
    <section className="bonuses section">
      <div className="container">
        <div className="bonuses-header">
          <FaGift className="gift-icon" />
          <h2 className="section-title">
            Bônus Exclusivos Para Quem Agir Agora
          </h2>
          <p className="section-subtitle">
            Além do ebook principal, você recebe gratuitamente:
          </p>
        </div>

        <div className="bonuses-grid">
          {bonuses.map((bonus, index) => (
            <div key={index} className="bonus-card">
              <div className="bonus-badge">BÔNUS {index + 1}</div>
              <div className="bonus-icon">{bonus.icon}</div>
              <h3 className="bonus-title">{bonus.title}</h3>
              <div className="bonus-value">
                <span className="value-label">Valor:</span>
                <span className="value-amount">{bonus.value}</span>
              </div>
              <p className="bonus-description">{bonus.description}</p>
              <div className="bonus-tag">GRÁTIS HOJE</div>
            </div>
          ))}
        </div>

        <div className="total-value">
          <div className="value-box">
            <div className="value-item">
              <span className="value-label">Valor Total do Pacote:</span>
              <span className="value-price strike">R$ 308,00</span>
            </div>
            <div className="value-item highlighted">
              <span className="value-label">Você Paga Apenas:</span>
              <span className="value-price special">R$ 97,00</span>
            </div>
            <div className="savings">
              <p>✨ Economia de R$ 211,00 (68% OFF)</p>
            </div>
          </div>
        </div>

        <div className="urgency-banner">
          <p>
            <strong>⚠️ ATENÇÃO:</strong> Os bônus são limitados! Apenas as próximas 50 pessoas 
            que adquirirem o programa receberão todos os bônus gratuitamente.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Bonuses;

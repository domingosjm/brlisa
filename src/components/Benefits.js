import React from 'react';
import './Benefits.css';
import { FaHeartbeat, FaClock, FaAppleAlt, FaFire, FaSmile, FaDumbbell } from 'react-icons/fa';

const Benefits = () => {
  const benefits = [
    {
      icon: <FaFire />,
      title: 'Reduza a Barriga',
      description: 'Perca medidas de forma saudável e definitiva, sem efeito sanfona'
    },
    {
      icon: <FaClock />,
      title: 'Apenas 20min/Dia',
      description: 'Treinos curtos e eficientes que cabem na sua rotina'
    },
    {
      icon: <FaAppleAlt />,
      title: 'Sem Passar Fome',
      description: 'Cardápios saborosos com comida de verdade que você já gosta'
    },
    {
      icon: <FaDumbbell />,
      title: 'Exercícios Simples',
      description: 'Movimentos fáceis que qualquer pessoa pode fazer em casa'
    },
    {
      icon: <FaSmile />,
      title: 'Mais Autoestima',
      description: 'Sinta-se confiante e bem com seu corpo novamente'
    },
    {
      icon: <FaHeartbeat />,
      title: 'Saúde em Dia',
      description: 'Melhore postura, disposição e bem-estar geral'
    }
  ];

  return (
    <section className="benefits section">
      <div className="container">
        <h2 className="section-title">
          O Que Você Vai Conquistar Com o <span className="highlight">Barriga Lisa em 30 Dias</span>
        </h2>
        <p className="section-subtitle">
          Um método completo que transforma não só seu corpo, mas sua relação com a alimentação e exercícios
        </p>

        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div key={index} className="benefit-card">
              <div className="benefit-icon">{benefit.icon}</div>
              <h3 className="benefit-title">{benefit.title}</h3>
              <p className="benefit-description">{benefit.description}</p>
            </div>
          ))}
        </div>

        <div className="stats-section">
          <div className="stat-box">
            <h3>Resultados Médios das Alunas:</h3>
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-number">-8cm</span>
                <span className="stat-label">de cintura em média</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">-5kg</span>
                <span className="stat-label">perdidos em 30 dias</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">98%</span>
                <span className="stat-label">recomendariam</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;

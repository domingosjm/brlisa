import React from 'react';
import './HowItWorks.css';
import { FaBook, FaUtensils, FaDumbbell, FaChartLine } from 'react-icons/fa';

const HowItWorks = () => {
  const steps = [
    {
      icon: <FaBook />,
      step: 'PASSO 1',
      title: 'Receba o Material Completo',
      description: 'Acesso imediato ao ebook com todo o método passo a passo, cardápios e treinos'
    },
    {
      icon: <FaUtensils />,
      step: 'PASSO 2',
      title: 'Siga os Cardápios Simples',
      description: 'Refeições práticas e saborosas que você pode preparar em poucos minutos'
    },
    {
      icon: <FaDumbbell />,
      step: 'PASSO 3',
      title: 'Faça os Exercícios em Casa',
      description: 'Treinos de 20 minutos sem equipamentos, feitos para quem tem rotina corrida'
    },
    {
      icon: <FaChartLine />,
      step: 'PASSO 4',
      title: 'Acompanhe Sua Evolução',
      description: 'Veja os resultados semana a semana com nosso sistema de acompanhamento'
    }
  ];

  return (
    <section className="how-it-works section">
      <div className="container">
        <h2 className="section-title">
          Como Funciona o Método <span className="highlight">Barriga Lisa</span>
        </h2>
        <p className="section-subtitle">
          Um sistema simples e comprovado que qualquer pessoa pode seguir
        </p>

        <div className="steps-grid">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-number">{index + 1}</div>
              <div className="step-icon">{step.icon}</div>
              <span className="step-label">{step.step}</span>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="method-features">
          <h3>Por Que Este Método É Diferente?</h3>
          <div className="features-list">
            <div className="feature">
              <span className="feature-icon">🎯</span>
              <div>
                <h4>Focado em Resultados</h4>
                <p>Cada exercício e receita foi criado pensando em queimar gordura abdominal</p>
              </div>
            </div>
            <div className="feature">
              <span className="feature-icon">⏰</span>
              <div>
                <h4>Cabe na Sua Rotina</h4>
                <p>Não precisa mudar sua vida, o método se adapta ao seu dia a dia</p>
              </div>
            </div>
            <div className="feature">
              <span className="feature-icon">🍽️</span>
              <div>
                <h4>Comida de Verdade</h4>
                <p>Sem shakes caros, sem suplementos, apenas alimentos que você já conhece</p>
              </div>
            </div>
            <div className="feature">
              <span className="feature-icon">💪</span>
              <div>
                <h4>Para Todos os Níveis</h4>
                <p>Mesmo se você é sedentária, pode começar hoje mesmo</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

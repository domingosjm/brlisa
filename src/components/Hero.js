import React from 'react';
import './Hero.css';
import { FaCheck } from 'react-icons/fa';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <div className="hero-badge">
          🔥 Mais de 10.000 mulheres já transformaram seus corpos
        </div>
        
        <h1 className="hero-title fade-in-up">
          Chega de Esconder a Barriga e Começar <span className="highlight">"Na Segunda-feira"</span>
        </h1>
        
        <p className="hero-subtitle fade-in-up">
          Reduza medidas, melhore sua postura e recupere sua autoestima em apenas 30 dias - <strong>sem passar fome e sem viver na academia</strong>
        </p>

        <div className="hero-features fade-in-up">
          <div className="feature-item">
            <FaCheck className="check-icon" />
            <span>Método simples e prático</span>
          </div>
          <div className="feature-item">
            <FaCheck className="check-icon" />
            <span>Sem dietas restritivas</span>
          </div>
          <div className="feature-item">
            <FaCheck className="check-icon" />
            <span>Apenas 20 minutos por dia</span>
          </div>
        </div>

        <div className="hero-cta">
          <a href="#vsl" className="btn btn-primary pulse-animation">
            📺 ASSISTIR VÍDEO GRATUITO
          </a>
          <p className="hero-cta-note">
            ⏰ Vagas limitadas - Oferta especial termina em breve
          </p>
        </div>

        <div className="hero-trust">
          <div className="trust-item">
            <span className="trust-number">10.000+</span>
            <span className="trust-label">Alunas Transformadas</span>
          </div>
          <div className="trust-item">
            <span className="trust-number">4.9/5.0</span>
            <span className="trust-label">Avaliação Média</span>
          </div>
          <div className="trust-item">
            <span className="trust-number">30 Dias</span>
            <span className="trust-label">Garantia Total</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

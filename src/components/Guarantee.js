import React from 'react';
import './Guarantee.css';
import { FaShieldAlt, FaCheckCircle } from 'react-icons/fa';

const Guarantee = () => {
  return (
    <section className="guarantee section">
      <div className="container">
        <div className="guarantee-content">
          <div className="guarantee-badge">
            <FaShieldAlt className="shield-icon" />
            <div className="badge-text">
              <span className="badge-number">30 DIAS</span>
              <span className="badge-label">Garantia Total</span>
            </div>
          </div>

          <h2 className="section-title">
            Garantia Incondicional de <span className="highlight">30 Dias</span>
          </h2>
          
          <p className="guarantee-description">
            Estamos tão confiantes nos resultados do Barriga Lisa em 30 Dias que oferecemos 
            uma garantia sem riscos: se você seguir o método e não ver resultados, 
            devolvemos 100% do seu dinheiro. Sem perguntas, sem burocracia.
          </p>

          <div className="guarantee-features">
            <div className="guarantee-feature">
              <FaCheckCircle className="check" />
              <span>Teste o método por 30 dias completos</span>
            </div>
            <div className="guarantee-feature">
              <FaCheckCircle className="check" />
              <span>Se não gostar, devolvemos seu dinheiro</span>
            </div>
            <div className="guarantee-feature">
              <FaCheckCircle className="check" />
              <span>Reembolso processado em até 7 dias úteis</span>
            </div>
            <div className="guarantee-feature">
              <FaCheckCircle className="check" />
              <span>Sem perguntas, sem complicações</span>
            </div>
          </div>

          <div className="guarantee-quote">
            <p>
              "Você não tem nada a perder, apenas gordura abdominal! Se não funcionar 
              para você, basta pedir o reembolso total. Simples assim."
            </p>
          </div>

          <div className="risk-reversal">
            <h3>Você Assume ZERO Riscos</h3>
            <p>
              Enquanto outras pessoas continuam adiando e esperando a "segunda-feira perfeita", 
              você pode estar transformando seu corpo HOJE. Comece agora com a segurança de 
              nossa garantia incondicional!
            </p>
          </div>

          <a href="#pricing" className="btn btn-primary guarantee-cta">
            QUERO COMEÇAR SEM RISCOS
          </a>
        </div>
      </div>
    </section>
  );
};

export default Guarantee;

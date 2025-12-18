import React from 'react';
import './Transformation.css';

const Transformation = () => {
  return (
    <section className="transformation section">
      <div className="container">
        <h2 className="section-title">
          Transformações Reais de Mulheres Como Você
        </h2>
        <p className="section-subtitle">
          Veja os resultados incríveis de quem seguiu o método Barriga Lisa em 30 Dias
        </p>

        <div className="transformation-grid">
          <div className="transformation-card">
            <div className="before-after">
              <div className="image-placeholder">
                <span>ANTES</span>
              </div>
              <div className="arrow">→</div>
              <div className="image-placeholder after">
                <span>DEPOIS</span>
              </div>
            </div>
            <div className="transformation-info">
              <h3>Maria Silva, 35 anos</h3>
              <p className="result">-9cm de cintura | -6kg em 30 dias</p>
              <p className="testimonial">
                "Nunca pensei que conseguiria reduzir minha barriga sem passar fome. 
                O método é simples e cabe perfeitamente na minha rotina!"
              </p>
            </div>
          </div>

          <div className="transformation-card">
            <div className="before-after">
              <div className="image-placeholder">
                <span>ANTES</span>
              </div>
              <div className="arrow">→</div>
              <div className="image-placeholder after">
                <span>DEPOIS</span>
              </div>
            </div>
            <div className="transformation-info">
              <h3>Ana Paula, 42 anos</h3>
              <p className="result">-11cm de cintura | -7kg em 30 dias</p>
              <p className="testimonial">
                "Após a gravidez, achei que nunca voltaria ao meu corpo. 
                Em 30 dias recuperei minha autoestima e uso roupas que não cabia há anos!"
              </p>
            </div>
          </div>

          <div className="transformation-card">
            <div className="before-after">
              <div className="image-placeholder">
                <span>ANTES</span>
              </div>
              <div className="arrow">→</div>
              <div className="image-placeholder after">
                <span>DEPOIS</span>
              </div>
            </div>
            <div className="transformation-info">
              <h3>Carla Mendes, 28 anos</h3>
              <p className="result">-7cm de cintura | -5kg em 30 dias</p>
              <p className="testimonial">
                "Trabalho o dia todo e não tinha tempo para academia. 
                Com apenas 20 minutos por dia em casa, consegui resultados que nunca imaginei!"
              </p>
            </div>
          </div>
        </div>

        <div className="transformation-cta">
          <p className="cta-text">Chegou a sua vez de se transformar!</p>
          <a href="#pricing" className="btn btn-primary">
            QUERO MEU ACESSO AGORA
          </a>
        </div>
      </div>
    </section>
  );
};

export default Transformation;

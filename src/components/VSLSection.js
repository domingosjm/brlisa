import React from 'react';
import './VSLSection.css';

const VSLSection = () => {
  return (
    <section id="vsl" className="vsl-section section">
      <div className="container">
        <h2 className="section-title">
          Descubra o Método que Está Mudando a Vida de Milhares de Mulheres
        </h2>
        <p className="section-subtitle">
          Assista ao vídeo completo e entenda como você pode transformar seu corpo em apenas 30 dias
        </p>

        <div className="video-container">
          <div className="video-wrapper">
            {/* Substitua este div por seu vídeo real */}
            <div className="video-placeholder">
              <div className="play-button">▶</div>
              <p>SEU VÍDEO VSL AQUI</p>
              <span className="video-note">
                Cole o código embed do seu vídeo (YouTube, Vimeo, ou plataforma de VSL)
              </span>
            </div>
            {/* Exemplo de incorporação:
            <iframe 
              src="https://www.youtube.com/embed/SEU_VIDEO_ID" 
              title="Barriga Lisa em 30 Dias"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            */}
          </div>

          <div className="video-benefits">
            <h3>Neste vídeo você vai descobrir:</h3>
            <ul>
              <li>✅ Por que as dietas tradicionais NÃO funcionam para perder barriga</li>
              <li>✅ O erro #1 que mantém você presa no efeito sanfona</li>
              <li>✅ Como reduzir medidas comendo comida de verdade</li>
              <li>✅ O método simples que leva apenas 20 minutos por dia</li>
              <li>✅ Resultados reais de mulheres comuns como você</li>
            </ul>
          </div>
        </div>

        <div className="urgency-box">
          <p className="urgency-text">
            ⚠️ <strong>ATENÇÃO:</strong> Esta oferta especial é válida apenas para as próximas 100 pessoas ou até meia-noite de hoje
          </p>
        </div>
      </div>
    </section>
  );
};

export default VSLSection;

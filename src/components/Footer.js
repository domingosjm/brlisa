import React from 'react';
import './Footer.css';
import { FaEnvelope, FaInstagram, FaFacebook } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">Barriga Lisa em 30 Dias</h3>
            <p className="footer-description">
              Transforme seu corpo e recupere sua autoestima com nosso método simples e eficaz.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Links Rápidos</h4>
            <ul className="footer-links">
              <li><a href="#vsl">Vídeo</a></li>
              <li><a href="#pricing">Comprar Agora</a></li>
              <li><a href="#testimonials">Depoimentos</a></li>
              <li><a href="#faq">Perguntas Frequentes</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Contato</h4>
            <ul className="footer-contact">
              <li>
                <FaEnvelope />
                <a href="mailto:contato@barrigalisa.com">contato@barrigalisa.com</a>
              </li>
            </ul>
            <div className="footer-social">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <FaInstagram />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <FaFacebook />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-legal">
            <p>© 2025 Barriga Lisa em 30 Dias. Todos os direitos reservados.</p>
            <div className="legal-links">
              <a href="#privacy">Política de Privacidade</a>
              <span>|</span>
              <a href="#terms">Termos de Uso</a>
            </div>
          </div>
          
          <div className="footer-disclaimer">
            <p>
              <strong>Aviso Legal:</strong> Os resultados podem variar de pessoa para pessoa. 
              As informações fornecidas não substituem orientação médica profissional. 
              Consulte sempre um médico antes de iniciar qualquer programa de exercícios ou dieta.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

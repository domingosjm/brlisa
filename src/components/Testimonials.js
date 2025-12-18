import React from 'react';
import './Testimonials.css';
import { FaStar } from 'react-icons/fa';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Juliana Rodrigues',
      age: 38,
      rating: 5,
      text: 'Tinha vergonha de usar biquíni na praia. Depois do método, perdi 8cm de cintura e voltei a me sentir linda! Minha autoestima está nas alturas!',
      result: '-8cm | -6kg'
    },
    {
      name: 'Patrícia Santos',
      age: 45,
      rating: 5,
      text: 'Já tentei de tudo: academia cara, nutricionista, dietas malucas. Nada funcionou. Com o Barriga Lisa, em 30 dias tive o resultado que buscava há anos!',
      result: '-10cm | -7kg'
    },
    {
      name: 'Fernanda Lima',
      age: 32,
      rating: 5,
      text: 'Sou mãe de 2 filhos e trabalho fora. Não tinha tempo pra nada. Os treinos de 20 minutos mudaram minha vida! Consigo fazer em casa enquanto as crianças brincam.',
      result: '-7cm | -5kg'
    },
    {
      name: 'Camila Oliveira',
      age: 29,
      rating: 5,
      text: 'O melhor investimento que fiz em mim mesma! As receitas são deliciosas e fáceis de fazer. Não sinto que estou de dieta, mas os resultados são incríveis!',
      result: '-9cm | -5.5kg'
    },
    {
      name: 'Adriana Costa',
      age: 51,
      rating: 5,
      text: 'Com 51 anos achei que não conseguiria mais emagrecer. Estava errada! O método é simples e funciona em qualquer idade. Voltei a usar roupas que não cabia há 10 anos!',
      result: '-11cm | -8kg'
    },
    {
      name: 'Renata Martins',
      age: 36,
      rating: 5,
      text: 'Tinha problemas de postura e dores nas costas. Além de perder barriga, melhorei muito minha postura e as dores sumiram! Resultado duplo!',
      result: '-6cm | -4kg'
    }
  ];

  return (
    <section className="testimonials section">
      <div className="container">
        <h2 className="section-title">
          O Que Nossas Alunas Estão Dizendo
        </h2>
        <p className="section-subtitle">
          Mais de 10.000 mulheres já transformaram seus corpos e suas vidas
        </p>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-header">
                <div className="testimonial-avatar">
                  {testimonial.name.charAt(0)}
                </div>
                <div className="testimonial-info">
                  <h4>{testimonial.name}</h4>
                  <span>{testimonial.age} anos</span>
                </div>
              </div>
              <div className="rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="star" />
                ))}
              </div>
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-result">
                <span>Resultado: {testimonial.result}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="testimonials-summary">
          <div className="summary-stat">
            <span className="summary-number">4.9/5.0</span>
            <span className="summary-label">⭐ Avaliação Média</span>
          </div>
          <div className="summary-stat">
            <span className="summary-number">10.000+</span>
            <span className="summary-label">Mulheres Transformadas</span>
          </div>
          <div className="summary-stat">
            <span className="summary-number">98%</span>
            <span className="summary-label">Taxa de Satisfação</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

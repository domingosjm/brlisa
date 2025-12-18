import React, { useState } from 'react';
import './FAQ.css';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'Como funciona o acesso ao ebook?',
      answer: 'Após a confirmação do pagamento, você receberá imediatamente um email com o link de acesso ao material completo. Você pode baixar o PDF e acessar quando quiser, de qualquer dispositivo.'
    },
    {
      question: 'Preciso ir para a academia?',
      answer: 'Não! Todos os exercícios foram criados para serem feitos em casa, sem equipamentos. Você só precisa de um tapete de yoga (ou toalha) e 20 minutos do seu dia.'
    },
    {
      question: 'Funciona para quem nunca fez exercício?',
      answer: 'Sim! O método foi desenvolvido para pessoas comuns, incluindo iniciantes. Os exercícios são progressivos e você pode adaptar conforme seu nível de condicionamento.'
    },
    {
      question: 'As receitas são complicadas?',
      answer: 'Não! Todas as receitas são simples, com ingredientes fáceis de encontrar no supermercado. A maioria leva menos de 30 minutos para preparar.'
    },
    {
      question: 'Preciso comprar suplementos ou shakes?',
      answer: 'Não é necessário! O método é baseado em alimentação real, com comida de verdade. Você não precisa gastar dinheiro com produtos caros.'
    },
    {
      question: 'Qual é o tempo de garantia?',
      answer: 'Você tem 30 dias de garantia incondicional. Se não ficar satisfeita com o método, devolvemos 100% do seu dinheiro, sem perguntas.'
    },
    {
      question: 'Funciona para quem tem mais de 40 anos?',
      answer: 'Sim! Temos alunas de todas as idades, de 25 a 60 anos, todas com excelentes resultados. O método se adapta a qualquer idade.'
    },
    {
      question: 'Vou passar fome?',
      answer: 'Absolutamente não! O método ensina você a comer de forma inteligente, com saciedade. Você vai comer comida de verdade e ficar satisfeita.'
    },
    {
      question: 'Quanto tempo leva para ver resultados?',
      answer: 'A maioria das alunas começa a notar mudanças na primeira semana. Resultados mais significativos aparecem entre 15-30 dias de prática consistente.'
    },
    {
      question: 'O pagamento é seguro?',
      answer: 'Sim! Utilizamos a plataforma Hotmart, uma das maiores e mais seguras empresas de pagamento digital do Brasil. Seus dados estão 100% protegidos.'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq section">
      <div className="container">
        <h2 className="section-title">
          Perguntas Frequentes
        </h2>
        <p className="section-subtitle">
          Tire suas dúvidas antes de começar sua transformação
        </p>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item ${openIndex === index ? 'active' : ''}`}
              onClick={() => toggleFAQ(index)}
            >
              <div className="faq-question">
                <h3>{faq.question}</h3>
                <span className="faq-icon">
                  {openIndex === index ? <FaChevronUp /> : <FaChevronDown />}
                </span>
              </div>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="faq-cta">
          <h3>Ainda tem dúvidas?</h3>
          <p>
            Lembre-se: você tem 30 dias de garantia para testar o método sem riscos. 
            Comece hoje e veja os resultados por si mesma!
          </p>
          <a href="#pricing" className="btn btn-primary">
            QUERO COMEÇAR AGORA
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;

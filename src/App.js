import React from 'react';
import './App.css';
import Hero from './components/Hero';
import VSLSection from './components/VSLSection';
import Benefits from './components/Benefits';
import Transformation from './components/Transformation';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Bonuses from './components/Bonuses';
import Guarantee from './components/Guarantee';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Hero />
      <VSLSection />
      <Benefits />
      <Transformation />
      <HowItWorks />
      <Testimonials />
      <Bonuses />
      <Guarantee />
      <Pricing />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;

import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Pricing from './components/Pricing';
import Quote from './components/Quote';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Services />
        <Pricing />
        <About />
        <Quote />
      </main>
      <Footer />
    </div>
  );
}

export default App;

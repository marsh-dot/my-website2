
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import WhyChooseUs from './components/WhyChooseUs';
import DashboardPreview from './components/DashboardPreview';
import Industries from './components/Industries';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#F5F9FD]">
      <Header />
      <main>
        <Hero />
        <Features />
        <WhyChooseUs />
        <DashboardPreview />
        <Industries />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;

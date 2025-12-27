import React from 'react';
import "./App.css";
import { ThemeProvider } from './components/ThemeProvider';
import { Toaster } from './components/ui/sonner';
import Header from './components/Header';
import Hero from './components/Hero';
import ValueHighlights from './components/ValueHighlights';
import Services from './components/Services';
import Projects from './components/Projects';
import Process from './components/Process';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import About from './components/About';
import Contact from './components/Contact';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <ThemeProvider>
      <div className="App min-h-screen bg-white dark:bg-[#021024] transition-colors">
        <Header />
        <main>
          <Hero />
          <ValueHighlights />
          <Services />
          <Projects />
          <Process />
          <Pricing />
          <Testimonials />
          <About />
          <Contact />
          <Newsletter />
        </main>
        <Footer />
        <Toaster />
      </div>
    </ThemeProvider>
  );
}

export default App;

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import ValuePropsSection from '@/components/sections/ValuePropsSection';
import ServicesSection from '@/components/sections/ServicesSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import VisitCTASection from '@/components/sections/VisitCTASection';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection id="hero" />
        <ValuePropsSection id="valeurs" />
        <ServicesSection id="services" />
        <TestimonialsSection id="avis" />
        <VisitCTASection id="visite" />
      </main>
      <Footer />
    </div>
  );
}

export default App;

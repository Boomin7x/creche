import { CONTENT } from '@/constants/content';
import { Button } from '@/components/ui/button';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';

interface HeroSectionProps {
  id: string;
}

export default function HeroSection({ id }: HeroSectionProps) {
  const { scrollToSection } = useSmoothScroll();

  return (
    <section
      id={id}
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `url('/Elements-landing-page/2149220049.jpg')`,
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 lg:px-8 max-w-5xl text-center text-white">
        <div className="mb-8">
          <img
            src="/Elements-landing-page/Logotypes/Logo Petit Manguier _ Quadri/Logo Petit Manguier_ quadri_Plan de travail 1.svg"
            alt="Petit Manguier"
            className="h-24 md:h-32 w-auto mx-auto"
          />
        </div>

        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
          {CONTENT.hero.title}
        </h1>

        <p className="text-lg md:text-2xl mb-8 text-gray-200">
          {CONTENT.hero.subtitle}
        </p>

        <Button
          size="lg"
          className="bg-brand-gold hover:bg-brand-gold-dark text-gray-900 font-semibold px-8 py-6 text-lg rounded-full shadow-lg"
          onClick={() => scrollToSection('visite')}
        >
          {CONTENT.hero.cta}
        </Button>
      </div>
    </section>
  );
}

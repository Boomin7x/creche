import { CONTENT } from "@/constants/content";
import { InfoBox } from "@/components/shared/InfoBox";
import { Button } from "@/components/ui/button";

interface VisitCTASectionProps {
  id: string;
}

export default function VisitCTASection({ id }: VisitCTASectionProps) {
  return (
    <section
      id={id}
      className="relative py-16 md:py-24 bg-cream overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        {/* Main Content - Two Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          {/* Tree Illustration - Left */}
          <div className="flex justify-center lg:justify-start">
            <img
              src="/Elements-landing-page/Logotypes/Illustration principale Petit Manguier/Logo Petit Manguier_Plan de travail 1 copie 2.svg"
              alt="Arbre Petit Manguier"
              className="w-full max-w-md lg:max-w-lg h-auto"
              loading="lazy"
            />
          </div>

          {/* Content - Right */}
          <div className="text-center lg:text-left">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-brown-tan">
              {CONTENT.visitCTA.title}
            </h2>
            <p className="text-base md:text-lg text-gray-800 mb-4 leading-relaxed">
              {CONTENT.visitCTA.subtitle}
            </p>
            <p className="text-base md:text-lg font-semibold text-gray-900 mb-8">
              {CONTENT.visitCTA.description}
            </p>
            <div className="flex justify-center lg:justify-start">
              <Button
                size="lg"
                className="bg-brand-terracotta hover:bg-brand-terracotta-dark text-white font-semibold px-10 py-6 text-base rounded-full shadow-lg"
              >
                {CONTENT.visitCTA.ctaPrimary}
              </Button>
            </div>
          </div>
        </div>

        {/* Info Boxes - Full Width Row */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 mb-12">
          {CONTENT.visitCTA.info.map((info) => (
            <InfoBox key={info.id} label={info.label} value={info.value} />
          ))}
        </div>

        {/* Second CTA Button - Centered */}
        <div className="flex justify-center">
          <Button
            size="lg"
            className="bg-brand-terracotta hover:bg-brand-terracotta-dark text-white font-semibold px-10 py-6 text-base rounded-full shadow-lg"
          >
            {CONTENT.visitCTA.ctaSecondary}
          </Button>
        </div>
      </div>

      {/* Bottom Wave Decoration */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 bg-black z-10"
        style={{
          clipPath: "ellipse(60% 100% at 50% 100%)",
          transform: "translateY(50%)",
        }}
      />
    </section>
  );
}

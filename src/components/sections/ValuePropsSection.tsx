import { CONTENT } from '@/constants/content';
import { Home, Trees, Heart } from 'lucide-react';

const iconMap = {
  home: Home,
  trees: Trees,
  heart: Heart,
};

interface ValuePropsSectionProps {
  id: string;
}

export default function ValuePropsSection({ id }: ValuePropsSectionProps) {
  return (
    <section id={id} className="bg-brand-olive py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <h2 className="text-center text-white text-xs md:text-sm font-bold mb-16 tracking-widest uppercase">
          {CONTENT.section.valueProps}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {CONTENT.valueProps.map((prop) => {
            const Icon = iconMap[prop.icon as keyof typeof iconMap];
            return (
              <div key={prop.id} className="text-center text-white px-4">
                <div className="flex justify-center mb-6">
                  <Icon className="w-14 h-14 md:w-20 md:h-20 stroke-[1.5]" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-4">
                  {prop.title}
                </h3>
                <p className="text-sm md:text-base text-white/95 leading-relaxed">
                  {prop.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

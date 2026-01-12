import { CONTENT } from '@/constants/content';
import { ServiceCard } from '@/components/shared/ServiceCard';

interface ServicesSectionProps {
  id: string;
}

export default function ServicesSection({ id }: ServicesSectionProps) {
  return (
    <section id={id} className="py-16 md:py-24 bg-cream-light">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <h2 className="text-center text-brown-tan text-2xl md:text-3xl lg:text-4xl font-bold mb-12 md:mb-20 tracking-wide">
          {CONTENT.section.services}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 max-w-6xl mx-auto">
          {CONTENT.services.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              items={service.items}
              color={service.color as 'cream' | 'gold'}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

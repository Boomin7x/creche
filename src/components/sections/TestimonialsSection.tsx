import { CONTENT } from '@/constants/content';
import { TestimonialCard } from '@/components/shared/TestimonialCard';

interface TestimonialsSectionProps {
  id: string;
}

export default function TestimonialsSection({ id }: TestimonialsSectionProps) {
  return (
    <section id={id} className="py-20 md:py-28 bg-cream-light relative overflow-hidden">
      {/* Decorative elements could be added here */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl relative z-10">
        <h2 className="text-center text-gray-800 text-2xl md:text-3xl lg:text-4xl font-bold mb-16">
          {CONTENT.section.testimonials}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {CONTENT.testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              name={testimonial.name}
              text={testimonial.text}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

import { Card } from "@/components/ui/card";
import { Quote } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  text: string;
}

export function TestimonialCard({ name, text }: TestimonialCardProps) {
  return (
    <Card className="p-8 md:p-10 bg-white rounded-xl shadow-md border-none">
      <Quote className="w-10 h-10 text-brand-gold mb-6 opacity-80" />
      <p className="text-gray-700 mb-6 italic text-sm md:text-base leading-relaxed">
        "{text}"
      </p>
      <p className="font-bold text-gray-800 text-base md:text-lg">— {name}</p>
    </Card>
  );
}

import { cn } from "@/lib/utils";

interface ServiceCardProps {
  title: string;
  items: string[];
  color: "cream" | "gold";
}

const colorClasses = {
  cream: "bg-cream",
  gold: "bg-brand-gold",
};

export function ServiceCard({ title, items, color }: ServiceCardProps) {
  return (
    <div className="flex flex-col md:flex-row h-full  overflow-hidden">
      {/* Blue image block */}
      <div className="w-full md:w-2/5 bg-[#A8C5E0] border-2 first:border-b-0 border-gray-800 min-h-[200px] md:min-h-[280px]" />

      {/* Content block */}
      <div
        className={cn(
          "w-full md:w-3/5 p-8 md:p-10 flex flex-col justify-center",
          colorClasses[color]
        )}
      >
        <h3 className="text-brand-terracotta text-xl md:text-2xl font-bold mb-6">
          {title}
        </h3>
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li
              key={index}
              className="text-gray-900 text-base md:text-lg leading-relaxed"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

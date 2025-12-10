import { Link } from "react-router-dom";
import { ArrowRight, LucideIcon } from "lucide-react";

interface SubsidiaryCardProps {
  name: string;
  slug: string;
  description: string;
  icon: LucideIcon;
  color: string;
  index: number;
}

export const SubsidiaryCard = ({ name, slug, description, icon: Icon, color, index }: SubsidiaryCardProps) => {
  return (
    <Link
      to={`/subsidiaries/${slug}`}
      className="group relative block p-6 lg:p-8 rounded-2xl bg-card border border-border overflow-hidden transition-all duration-500 hover-lift hover:border-secondary/50"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Background Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
      
      {/* Icon */}
      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="w-7 h-7 text-primary-foreground" />
      </div>

      {/* Content */}
      <h3 className="font-serif text-xl lg:text-2xl font-semibold text-foreground mb-3 group-hover:text-secondary transition-colors duration-300">
        {name}
      </h3>
      <p className="text-muted-foreground text-sm lg:text-base leading-relaxed mb-6 line-clamp-3">
        {description}
      </p>

      {/* CTA */}
      <div className="flex items-center gap-2 text-secondary font-medium">
        <span className="text-sm">Learn More</span>
        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-2 transition-transform duration-300" />
      </div>

      {/* Corner Decoration */}
      <div className="absolute -bottom-8 -right-8 w-24 h-24 rounded-full bg-gradient-to-br from-secondary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </Link>
  );
};

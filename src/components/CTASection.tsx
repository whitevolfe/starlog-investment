import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";

export const CTASection = () => {
  return (
    <section className="py-24 bg-gradient-hero relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-gold-light text-sm font-medium mb-6 animate-fade-in-down">
            Partner With Us
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6 leading-tight animate-fade-in-up">
            Ready to Explore
            <br />
            <span className="text-gradient-gold">Opportunities Together?</span>
          </h2>
          <p className="text-lg text-slate-light max-w-2xl mx-auto mb-10 animate-fade-in-up animation-delay-200">
            Whether you're looking for investment opportunities, business partnerships, or career growth, 
            Starlog Groups of Companies welcomes you to be part of our success story.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animation-delay-400">
            <Button variant="hero" size="xl" asChild>
              <Link to="/contact" className="gap-2">
                Contact Us Today
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button variant="hero-outline" size="xl" asChild>
              <a href="tel:+94112345678" className="gap-2">
                <Phone className="w-5 h-5" />
                +94 11 234 5678
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

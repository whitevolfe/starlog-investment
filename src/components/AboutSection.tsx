import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";

const highlights = [
  "Diversified portfolio across 7+ industries",
  "Committed to sustainable business practices",
  "Strong governance and ethical standards",
  "Continuous innovation and growth mindset",
];

export const AboutSection = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-left">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
              About Starlog Group
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Building Tomorrow's
              <br />
              <span className="text-gradient-gold">Success Today</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Founded over a decade ago, Starlog Groups of Companies has grown from a single venture 
              into a powerful conglomerate spanning multiple industries. Our journey is marked by 
              resilience, innovation, and an unwavering commitment to excellence.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Today, we operate across investment, trading, tourism, gemstones, construction, 
              sustainable forestry, and logistics — each subsidiary driven by the same core values 
              that define our group: integrity, innovation, and impact.
            </p>

            {/* Highlights */}
            <ul className="space-y-3 mb-8">
              {highlights.map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>

            <Button variant="gold" size="lg" asChild>
              <Link to="/about" className="gap-2">
                Learn Our Story
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>

          {/* Right Visual */}
          <div className="relative animate-fade-in-right">
            {/* Main Card */}
            <div className="relative bg-gradient-hero rounded-3xl p-8 lg:p-12 overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23D4AF37' fill-opacity='0.3'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`
              }} />
              
              <div className="relative z-10">
                <div className="w-20 h-20 rounded-2xl bg-gradient-gold flex items-center justify-center mb-8 shadow-gold animate-float">
                  <span className="font-serif font-bold text-3xl text-primary">S</span>
                </div>
                <h3 className="font-serif text-2xl lg:text-3xl font-bold text-primary-foreground mb-4">
                  Our Vision
                </h3>
                <p className="text-slate-light text-lg leading-relaxed mb-6">
                  "To be Sri Lanka's most trusted and diversified conglomerate, creating lasting 
                  value for stakeholders while contributing to national development and sustainable growth."
                </p>
                <div className="flex items-center gap-4 pt-6 border-t border-primary-foreground/10">
                  <div className="text-center">
                    <div className="font-serif text-3xl font-bold text-gold">2014</div>
                    <div className="text-sm text-slate-light">Founded</div>
                  </div>
                  <div className="w-px h-12 bg-primary-foreground/20" />
                  <div className="text-center">
                    <div className="font-serif text-3xl font-bold text-gold">Sri Lanka</div>
                    <div className="text-sm text-slate-light">Headquarters</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-card rounded-2xl p-5 shadow-lg-custom border border-border animate-float animation-delay-300">
              <div className="font-serif text-3xl font-bold text-secondary mb-1">10+</div>
              <div className="text-sm text-muted-foreground">Years of Trust</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

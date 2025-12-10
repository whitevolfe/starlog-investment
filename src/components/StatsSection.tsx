import { useEffect, useRef, useState } from "react";
import { Building2, Users, Calendar, Globe } from "lucide-react";

const stats = [
  {
    icon: Building2,
    value: 7,
    suffix: "+",
    label: "Subsidiary Companies",
    description: "Diverse portfolio across industries",
  },
  {
    icon: Calendar,
    value: 10,
    suffix: "+",
    label: "Years of Excellence",
    description: "A decade of proven success",
  },
  {
    icon: Users,
    value: 75,
    suffix: "+",
    label: "Team Members",
    description: "Dedicated professionals",
  },
  {
    icon: Globe,
    value: 5,
    suffix: "+",
    label: "Countries Served",
    description: "Global reach and impact",
  },
];

const useCountUp = (end: number, duration: number = 2000, startOnView: boolean = true) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!startOnView) {
      animateCount();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
          animateCount();
        }
      },
      { threshold: 0.5 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted, end, duration, startOnView]);

  const animateCount = () => {
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  };

  return { count, elementRef };
};

export const StatsSection = () => {
  return (
    <section className="py-20 bg-card relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-accent/5" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const { count, elementRef } = useCountUp(stat.value, 2000);
            
            return (
              <div
                key={index}
                ref={elementRef}
                className="text-center p-6 rounded-2xl bg-background/50 backdrop-blur-sm border border-border hover:border-secondary/50 hover:shadow-gold transition-all duration-500 hover-lift group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-gold mx-auto mb-4 flex items-center justify-center shadow-gold group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-7 h-7 text-primary" />
                </div>
                <div className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-2">
                  {count}
                  <span className="text-secondary">{stat.suffix}</span>
                </div>
                <h3 className="font-semibold text-foreground mb-1">{stat.label}</h3>
                <p className="text-sm text-muted-foreground">{stat.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

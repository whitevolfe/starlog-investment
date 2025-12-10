import { TrendingUp, Heart, Award } from "lucide-react";

const values = [
  {
    icon: TrendingUp,
    title: "Growth & Innovation",
    description: "We embrace change and continuously seek new opportunities to evolve, leveraging cutting-edge technologies and forward-thinking strategies to stay ahead in dynamic markets.",
    color: "from-emerald-500 to-teal-600",
  },
  {
    icon: Heart,
    title: "People First",
    description: "Our greatest asset is our people. We foster a culture of respect, collaboration, and empowerment, investing in our team's growth and well-being at every level.",
    color: "from-rose-500 to-pink-600",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We are committed to delivering exceptional quality in everything we do. From customer service to project execution, excellence is our standard, not our goal.",
    color: "from-amber-500 to-orange-600",
  },
];

export const ValuesSection = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
            Our Core Values
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Principles That <span className="text-gradient-gold">Guide Us</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            These values form the foundation of our corporate culture and drive every decision we make.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl bg-card border border-border hover:border-secondary/50 transition-all duration-500 hover-lift"
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              
              {/* Icon */}
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <value.icon className="w-8 h-8 text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="font-serif text-2xl font-semibold text-foreground mb-4 group-hover:text-secondary transition-colors duration-300">
                {value.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {value.description}
              </p>

              {/* Decorative Line */}
              <div className="absolute bottom-0 left-8 right-8 h-1 bg-gradient-to-r from-transparent via-secondary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

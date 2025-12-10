import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { TrendingUp, ShoppingBag, Plane, Diamond, Hammer, Trees, Truck, ArrowRight, CheckCircle } from "lucide-react";

const services = [
  {
    icon: TrendingUp,
    title: "Investment & Finance",
    description: "Comprehensive investment solutions, portfolio management, and wealth creation strategies.",
    features: ["Portfolio Management", "Trading Services", "Risk Assessment", "Retirement Planning"],
    link: "/subsidiaries/starlog-investment",
    color: "from-blue-500 to-indigo-600",
  },
  {
    icon: ShoppingBag,
    title: "Trading & Distribution",
    description: "Import/export operations and wholesale distribution across diverse product categories.",
    features: ["Import & Export", "Wholesale Distribution", "Commodity Trading", "Supply Chain"],
    link: "/subsidiaries/starlog-tradings",
    color: "from-purple-500 to-violet-600",
  },
  {
    icon: Plane,
    title: "Travel & Tourism",
    description: "Curated travel experiences for individuals, groups, and corporate clients.",
    features: ["Tour Packages", "Corporate Travel", "MICE Services", "Adventure Tourism"],
    link: "/subsidiaries/starlog-international",
    color: "from-cyan-500 to-teal-600",
  },
  {
    icon: Diamond,
    title: "Gems & Jewelry",
    description: "Precious gemstone mining, processing, and exquisite jewelry craftsmanship.",
    features: ["Gemstone Mining", "Custom Jewelry", "Certification", "Global Export"],
    link: "/subsidiaries/sm-gem-jewellery",
    color: "from-pink-500 to-rose-600",
  },
  {
    icon: Hammer,
    title: "Construction & Engineering",
    description: "Full-service construction delivering landmark commercial and residential projects.",
    features: ["Commercial Building", "Infrastructure", "Project Management", "Green Building"],
    link: "/subsidiaries/starlog-engineering",
    color: "from-orange-500 to-amber-600",
  },
  {
    icon: Trees,
    title: "Sustainable Forestry",
    description: "Premium hardwood cultivation and sustainable agricultural practices.",
    features: ["Hardwood Cultivation", "Reforestation", "Carbon Credits", "Organic Agriculture"],
    link: "/subsidiaries/farmex-green-world",
    color: "from-green-500 to-emerald-600",
  },
  {
    icon: Truck,
    title: "Logistics & Supply Chain",
    description: "End-to-end logistics solutions from first-mile to last-mile delivery nationwide.",
    features: ["First & Last Mile", "Warehousing", "E-commerce Logistics", "Cold Chain"],
    link: "/subsidiaries/transmisi",
    color: "from-slate-500 to-zinc-600",
  },
];

const Services = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `radial-gradient(circle at 75% 25%, hsl(45 93% 47% / 0.2) 0%, transparent 50%)`
        }} />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-gold-light text-sm font-medium mb-6 animate-fade-in-down">
              Our Services
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in-up">
              Comprehensive <span className="text-gradient-gold">Solutions</span>
            </h1>
            <p className="text-xl text-slate-light max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
              From investment to logistics, we offer a complete range of services through 
              our specialized subsidiary companies.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-card border border-border hover:border-secondary/50 transition-all duration-500 hover-lift"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-3 group-hover:text-secondary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  to={service.link}
                  className="inline-flex items-center gap-2 text-secondary font-medium group/link"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6">
              Need a Custom <span className="text-gradient-gold">Solution?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our diverse portfolio allows us to create integrated solutions tailored to your specific needs. 
              Let's discuss how we can help you achieve your goals.
            </p>
            <Button variant="gold" size="xl" asChild>
              <Link to="/contact" className="gap-2">
                Discuss Your Requirements
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;

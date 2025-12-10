import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Users, Target, Globe, Award } from "lucide-react";

const About = () => {
  const milestones = [
    { year: "2014", title: "Foundation", description: "Starlog Groups was established with a vision for diversified excellence." },
    { year: "2016", title: "Expansion", description: "Launched trading and investment divisions, expanding our portfolio." },
    { year: "2018", title: "Global Reach", description: "Extended operations to international markets and tourism sector." },
    { year: "2020", title: "Sustainability Focus", description: "Introduced sustainable forestry and green initiatives." },
    { year: "2022", title: "Digital Transformation", description: "Modernized operations with cutting-edge technology solutions." },
    { year: "2024", title: "Continued Growth", description: "7+ subsidiaries strong, serving clients across multiple industries." },
  ];

  const leadership = [
    { name: "Board of Directors", description: "Experienced leaders guiding strategic vision" },
    { name: "Executive Management", description: "Driving operational excellence daily" },
    { name: "Advisory Council", description: "Industry experts providing insights" },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, hsl(45 93% 47% / 0.2) 0%, transparent 50%)`
        }} />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-gold-light text-sm font-medium mb-6 animate-fade-in-down">
              About Us
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in-up">
              A Legacy of <span className="text-gradient-gold">Excellence</span>
            </h1>
            <p className="text-xl text-slate-light max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
              Discover the story behind Starlog Groups of Companies and our commitment to 
              driving innovation across diverse industries.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
                Our Story
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6">
                From Vision to <span className="text-gradient-gold">Reality</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Founded in 2014, Starlog Groups of Companies began with a simple yet ambitious vision: 
                to create a diversified conglomerate that would contribute meaningfully to Sri Lanka's 
                economic development while maintaining the highest standards of corporate governance.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Over the past decade, we have grown from a single venture into a powerful group of 
                companies spanning investment, trading, tourism, gemstones, construction, sustainable 
                forestry, and logistics. Each subsidiary operates with autonomy while benefiting from 
                the collective strength and resources of the group.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: Users, label: "75+ Team Members" },
                  { icon: Globe, label: "5+ Countries Served" },
                  { icon: Target, label: "7+ Subsidiaries" },
                  { icon: Award, label: "10+ Years Experience" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-secondary" />
                    </div>
                    <span className="font-medium text-foreground">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-hero rounded-3xl p-8 lg:p-12">
                <div className="w-16 h-16 rounded-2xl bg-gradient-gold flex items-center justify-center mb-6 shadow-gold">
                  <span className="font-serif font-bold text-3xl text-primary">S</span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-primary-foreground mb-4">Our Philosophy</h3>
                <p className="text-slate-light leading-relaxed mb-6">
                  "We believe in building businesses that create lasting value — for our stakeholders, 
                  our communities, and our nation. Every decision we make is guided by our core values 
                  of integrity, innovation, and impact."
                </p>
                <p className="text-gold-light font-medium">— The Starlog Leadership</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
              Our Journey
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
              Key <span className="text-gradient-gold">Milestones</span>
            </h2>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border hidden md:block" />
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="p-6 rounded-2xl bg-card border border-border hover:border-secondary/50 transition-colors hover-lift">
                      <span className="text-secondary font-bold text-lg">{milestone.year}</span>
                      <h3 className="font-serif text-xl font-semibold text-foreground mt-2 mb-2">{milestone.title}</h3>
                      <p className="text-muted-foreground">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-4 h-4 rounded-full bg-secondary shadow-gold z-10" />
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
              Leadership
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Guided by <span className="text-gradient-gold">Experience</span>
            </h2>
            <p className="text-muted-foreground">
              Our leadership team brings decades of combined experience across industries.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {leadership.map((item, index) => (
              <div key={index} className="text-center p-8 rounded-2xl bg-card border border-border hover:border-secondary/50 transition-colors hover-lift">
                <div className="w-20 h-20 rounded-full bg-gradient-gold mx-auto mb-6 flex items-center justify-center shadow-gold">
                  <Users className="w-10 h-10 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">{item.name}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
              Join Our Journey
            </h2>
            <p className="text-lg text-slate-light mb-8">
              Whether you're looking to partner with us, invest, or join our team, 
              we'd love to hear from you.
            </p>
            <Button variant="hero" size="xl" asChild>
              <Link to="/contact" className="gap-2">
                Get in Touch
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;

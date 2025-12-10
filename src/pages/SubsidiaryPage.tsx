import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { subsidiariesData } from "@/data/subsidiaries";
import { ArrowRight, Mail, Phone, MapPin, CheckCircle, ArrowLeft, Target, Eye } from "lucide-react";

const SubsidiaryPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const subsidiary = slug ? subsidiariesData[slug] : null;

  if (!subsidiary) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="text-center">
            <h1 className="font-serif text-4xl font-bold text-foreground mb-4">Company Not Found</h1>
            <p className="text-muted-foreground mb-8">The subsidiary you're looking for doesn't exist.</p>
            <Button variant="gold" asChild>
              <Link to="/">Return to Home</Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className={`relative pt-32 pb-20 bg-gradient-to-br ${subsidiary.color} overflow-hidden`}>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <Link to="/" className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-8 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </Link>

          <div className="max-w-4xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 text-white text-sm font-medium mb-4 animate-fade-in-down">
              Starlog Groups of Companies
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight animate-fade-in-up">
              {subsidiary.name}
            </h1>
            <p className="text-xl text-white/90 mb-4 animate-fade-in-up animation-delay-200">
              {subsidiary.tagline}
            </p>
            <p className="text-lg text-white/80 max-w-3xl leading-relaxed animate-fade-in-up animation-delay-300">
              {subsidiary.heroDescription}
            </p>

            <div className="flex flex-wrap gap-4 mt-8 animate-fade-in-up animation-delay-400">
              <Button variant="hero" size="lg" asChild>
                <a href={`mailto:${subsidiary.contact.email}`} className="gap-2">
                  <Mail className="w-5 h-5" />
                  Contact Us
                </a>
              </Button>
              <Button variant="hero-outline" size="lg" asChild>
                <a href={`tel:${subsidiary.contact.phone}`} className="gap-2">
                  <Phone className="w-5 h-5" />
                  {subsidiary.contact.phone}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
                About Us
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Who We <span className="text-gradient-gold">Are</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                {subsidiary.description}
              </p>
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Target Audience:</strong> {subsidiary.targetAudience}
              </p>
            </div>

            {/* Vision & Mission Cards */}
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-card border border-border hover:border-secondary/50 transition-colors hover-lift">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${subsidiary.color} flex items-center justify-center flex-shrink-0`}>
                    <Eye className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-2">Our Vision</h3>
                    <p className="text-muted-foreground">{subsidiary.vision}</p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-card border border-border hover:border-secondary/50 transition-colors hover-lift">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${subsidiary.color} flex items-center justify-center flex-shrink-0`}>
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-2">Our Mission</h3>
                    <p className="text-muted-foreground">{subsidiary.mission}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
              What We Offer
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Our <span className="text-gradient-gold">Services</span>
            </h2>
            <p className="text-muted-foreground">
              Comprehensive solutions designed to meet your specific needs and exceed expectations.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {subsidiary.services.map((service, index) => (
              <div
                key={index}
                className="p-5 rounded-xl bg-card border border-border hover:border-secondary/50 hover:shadow-elegant transition-all duration-300 hover-lift"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <CheckCircle className="w-6 h-6 text-secondary mb-3" />
                <h3 className="font-medium text-foreground">{service}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
              Why Choose Us
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Our <span className="text-gradient-gold">Advantages</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {subsidiary.features.map((feature, index) => (
              <div
                key={index}
                className="flex gap-5 p-6 rounded-2xl bg-card border border-border hover:border-secondary/50 transition-all duration-300 hover-lift"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${subsidiary.color} flex items-center justify-center flex-shrink-0`}>
                  <span className="font-serif text-2xl font-bold text-white">{index + 1}</span>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className={`py-20 bg-gradient-to-br ${subsidiary.color}`}>
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-white/90 mb-8">
              Contact us today to discuss how we can help you achieve your goals.
            </p>

            <div className="grid sm:grid-cols-3 gap-6 mb-10">
              <div className="p-6 rounded-xl bg-white/10 backdrop-blur-sm">
                <Mail className="w-8 h-8 text-white mx-auto mb-3" />
                <h4 className="font-medium text-white mb-1">Email</h4>
                <a href={`mailto:${subsidiary.contact.email}`} className="text-white/80 hover:text-white transition-colors text-sm">
                  {subsidiary.contact.email}
                </a>
              </div>
              <div className="p-6 rounded-xl bg-white/10 backdrop-blur-sm">
                <Phone className="w-8 h-8 text-white mx-auto mb-3" />
                <h4 className="font-medium text-white mb-1">Phone</h4>
                <a href={`tel:${subsidiary.contact.phone}`} className="text-white/80 hover:text-white transition-colors text-sm">
                  {subsidiary.contact.phone}
                </a>
              </div>
              <div className="p-6 rounded-xl bg-white/10 backdrop-blur-sm">
                <MapPin className="w-8 h-8 text-white mx-auto mb-3" />
                <h4 className="font-medium text-white mb-1">Address</h4>
                <p className="text-white/80 text-sm">{subsidiary.contact.address}</p>
              </div>
            </div>

            <Button variant="hero" size="xl" asChild>
              <Link to="/contact" className="gap-2">
                Contact Our Team
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default SubsidiaryPage;

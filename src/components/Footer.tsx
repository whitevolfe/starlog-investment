import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Facebook, Twitter, Instagram, ArrowRight } from "lucide-react";

const subsidiaries = [
  { name: "Starlog Investment Ltd", slug: "starlog-investment" },
  { name: "Starlog Tradings", slug: "starlog-tradings" },
  { name: "Starlog International Pvt Ltd", slug: "starlog-international" },
  { name: "SM Gem & Jewellery", slug: "sm-gem-jewellery" },
  { name: "Starlog Engineering Construction", slug: "starlog-engineering" },
  { name: "Farmex Green World Pvt Ltd", slug: "farmex-green-world" },
  { name: "Transmisi Pvt Ltd", slug: "transmisi" },
];

const quickLinks = [
  { name: "About Us", path: "/about" },
  { name: "Our Services", path: "/services" },
  { name: "Contact", path: "/contact" },
  { name: "Careers", path: "/careers" },
];

export const Footer = () => {
  return (
    <footer className="bg-gradient-hero text-primary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-gradient-gold flex items-center justify-center shadow-gold">
                <span className="font-serif font-bold text-primary text-xl">S</span>
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg">Starlog</h3>
                <p className="text-xs text-gold-light">Groups of Companies</p>
              </div>
            </Link>
            <p className="text-slate-light text-sm leading-relaxed mb-6">
              A diversified conglomerate with over 10 years of excellence across multiple industries, 
              driving innovation and sustainable growth in Sri Lanka and beyond.
            </p>
            <div className="flex gap-3">
              {[Linkedin, Facebook, Twitter, Instagram].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-navy-light/50 flex items-center justify-center hover:bg-secondary hover:text-primary transition-all duration-300 hover-lift"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Our Companies */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-6 text-gold">Our Companies</h4>
            <ul className="space-y-3">
              {subsidiaries.slice(0, 5).map((sub) => (
                <li key={sub.slug}>
                  <Link
                    to={`/subsidiaries/${sub.slug}`}
                    className="text-slate-light hover:text-gold-light transition-colors duration-200 text-sm flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    <span>{sub.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-6 text-gold">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-slate-light hover:text-gold-light transition-colors duration-200 text-sm flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-6 text-gold">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                <span className="text-slate-light text-sm">
                  123 Business Avenue,<br />
                  Colombo 03, Sri Lanka
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-secondary flex-shrink-0" />
                <a href="tel:+94112345678" className="text-slate-light text-sm hover:text-gold-light transition-colors">
                  +94 11 234 5678
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-secondary flex-shrink-0" />
                <a href="mailto:info@starloggroup.com" className="text-slate-light text-sm hover:text-gold-light transition-colors">
                  info@starloggroup.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-navy-light">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-light text-sm">
              © {new Date().getFullYear()} Starlog Groups of Companies. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <Link to="/privacy" className="text-slate-light hover:text-gold-light transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-slate-light hover:text-gold-light transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

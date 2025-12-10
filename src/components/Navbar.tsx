import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const subsidiaries = [
  { name: "Starlog Investment Ltd", slug: "starlog-investment" },
  { name: "Starlog Tradings", slug: "starlog-tradings" },
  { name: "Starlog International Pvt Ltd", slug: "starlog-international" },
  { name: "SM Gem & Jewellery", slug: "sm-gem-jewellery" },
  { name: "Starlog Engineering Construction", slug: "starlog-engineering" },
  { name: "Farmex Green World Pvt Ltd", slug: "farmex-green-world" },
  { name: "Transmisi Pvt Ltd", slug: "transmisi" },
];

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Subsidiaries", path: "#", hasDropdown: true },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsDropdownOpen(false);
  }, [location]);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled
          ? "bg-card/95 backdrop-blur-md shadow-elegant py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-lg bg-gradient-gold flex items-center justify-center shadow-gold group-hover:scale-105 transition-transform duration-300">
              <span className="font-serif font-bold text-primary text-xl">S</span>
            </div>
            <div className="hidden sm:block">
              <h1 className={cn(
                "font-serif font-bold text-lg leading-tight transition-colors duration-300",
                isScrolled ? "text-foreground" : "text-primary-foreground"
              )}>
                Starlog
              </h1>
              <p className={cn(
                "text-xs font-medium transition-colors duration-300",
                isScrolled ? "text-muted-foreground" : "text-gold-light"
              )}>
                Groups of Companies
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div key={link.name} className="relative">
                {link.hasDropdown ? (
                  <div
                    className="relative"
                    onMouseEnter={() => setIsDropdownOpen(true)}
                    onMouseLeave={() => setIsDropdownOpen(false)}
                  >
                    <button
                      className={cn(
                        "flex items-center gap-1.5 px-4 py-2.5 rounded-lg font-medium transition-all duration-300",
                        isScrolled
                          ? "text-foreground hover:bg-muted"
                          : "text-primary-foreground hover:bg-primary-foreground/10"
                      )}
                    >
                      {link.name}
                      <ChevronDown className={cn(
                        "w-4 h-4 transition-transform duration-300",
                        isDropdownOpen && "rotate-180"
                      )} />
                    </button>

                    {/* Dropdown */}
                    <div
                      className={cn(
                        "absolute top-full left-0 pt-2 transition-all duration-300",
                        isDropdownOpen
                          ? "opacity-100 translate-y-0 pointer-events-auto"
                          : "opacity-0 -translate-y-2 pointer-events-none"
                      )}
                    >
                      <div className="bg-card rounded-xl shadow-lg-custom border border-border overflow-hidden min-w-[280px]">
                        <div className="p-2">
                          {subsidiaries.map((sub, index) => (
                            <Link
                              key={sub.slug}
                              to={`/subsidiaries/${sub.slug}`}
                              className={cn(
                                "block px-4 py-3 rounded-lg text-foreground hover:bg-secondary/20 hover:text-secondary transition-all duration-200",
                                "animate-fade-in-up opacity-0"
                              )}
                              style={{ animationDelay: `${index * 50}ms`, animationFillMode: "forwards" }}
                            >
                              <span className="font-medium">{sub.name}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    to={link.path}
                    className={cn(
                      "px-4 py-2.5 rounded-lg font-medium transition-all duration-300 link-underline",
                      location.pathname === link.path
                        ? isScrolled
                          ? "text-secondary"
                          : "text-gold"
                        : isScrolled
                          ? "text-foreground hover:text-secondary"
                          : "text-primary-foreground hover:text-gold-light"
                    )}
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button variant="gold" size="lg" asChild>
              <Link to="/contact">Get in Touch</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={cn(
              "lg:hidden p-2 rounded-lg transition-colors duration-300",
              isScrolled ? "text-foreground" : "text-primary-foreground"
            )}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "lg:hidden absolute top-full left-0 right-0 bg-card border-b border-border shadow-lg transition-all duration-300 overflow-hidden",
          isMobileMenuOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <div key={link.name}>
                {link.hasDropdown ? (
                  <div>
                    <button
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className="flex items-center justify-between w-full px-4 py-3 rounded-lg font-medium text-foreground hover:bg-muted transition-colors"
                    >
                      {link.name}
                      <ChevronDown className={cn(
                        "w-4 h-4 transition-transform duration-300",
                        isDropdownOpen && "rotate-180"
                      )} />
                    </button>
                    <div className={cn(
                      "overflow-hidden transition-all duration-300",
                      isDropdownOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    )}>
                      <div className="pl-4 py-2 space-y-1">
                        {subsidiaries.map((sub) => (
                          <Link
                            key={sub.slug}
                            to={`/subsidiaries/${sub.slug}`}
                            className="block px-4 py-2.5 rounded-lg text-muted-foreground hover:text-secondary hover:bg-secondary/10 transition-colors"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    to={link.path}
                    className={cn(
                      "block px-4 py-3 rounded-lg font-medium transition-colors",
                      location.pathname === link.path
                        ? "text-secondary bg-secondary/10"
                        : "text-foreground hover:bg-muted"
                    )}
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-4 border-t border-border">
              <Button variant="gold" size="lg" className="w-full" asChild>
                <Link to="/contact">Get in Touch</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

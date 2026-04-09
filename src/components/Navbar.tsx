import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { label: "Home", href: "#" },
    { label: "About", href: "#about" },
    { label: "Coffee Experience", href: "#experience" },
    { label: "Menu", href: "#menu" },
    { label: "Visit Us", href: "#visit" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex flex-col items-center">
            <span className="font-serif text-2xl font-bold tracking-wide text-foreground">GENIKA</span>
            <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-sans">Café</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-sans font-medium text-muted-foreground hover:text-foreground transition-colors duration-300 tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <a
            href="#reserve"
            className="hidden lg:inline-flex items-center px-6 py-2.5 bg-primary text-primary-foreground text-sm font-sans font-medium tracking-wider uppercase rounded-sm hover:bg-soft-brown/90 transition-colors duration-300"
          >
            Reserve a Table
          </a>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-foreground p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden bg-background border-t border-border">
          <div className="px-6 py-6 flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-base font-sans text-muted-foreground hover:text-foreground transition-colors py-2"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#reserve"
              onClick={() => setIsOpen(false)}
              className="mt-2 inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground text-sm font-sans font-medium tracking-wider uppercase rounded-sm"
            >
              Reserve a Table
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

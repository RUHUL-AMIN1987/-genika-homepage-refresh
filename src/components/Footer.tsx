const Footer = () => {
  return (
    <footer id="contact" className="bg-foreground py-16">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <span className="font-serif text-2xl font-bold tracking-wide text-primary-foreground">GENIKA</span>
              <span className="block text-[10px] tracking-[0.3em] uppercase text-primary-foreground/60 font-sans">Café</span>
            </div>
            <p className="font-sans text-sm text-primary-foreground/50 leading-relaxed max-w-xs">
              Coffeehouse by Day, Tavern by Night. Specialty coffee and handcrafted cocktails in Washington, DC.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-base text-primary-foreground font-medium mb-4">Quick Links</h4>
            <div className="space-y-2">
              {["Home", "About", "Menu", "Visit Us", "Reservations"].map((link) => (
                <a key={link} href="#" className="block font-sans text-sm text-primary-foreground/50 hover:text-gold transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-serif text-base text-primary-foreground font-medium mb-4">Follow Us</h4>
            <div className="space-y-2">
              {["Instagram", "Facebook", "Twitter"].map((social) => (
                <a key={social} href="#" className="block font-sans text-sm text-primary-foreground/50 hover:text-gold transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8">
          <p className="font-sans text-xs text-primary-foreground/30 text-center">
            © 2026 Genika Café. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

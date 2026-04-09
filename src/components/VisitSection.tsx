import { Clock, MapPin, Phone } from "lucide-react";

const VisitSection = () => {
  return (
    <section id="visit" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-sans text-gold text-sm tracking-[0.3em] uppercase mb-4">Visit Us</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground font-medium leading-snug">
            Come Say Hello
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-10 lg:gap-16 max-w-4xl mx-auto">
          {/* Hours */}
          <div className="text-center">
            <div className="w-14 h-14 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center">
              <Clock className="w-6 h-6 text-gold" />
            </div>
            <h3 className="font-serif text-xl text-foreground font-medium mb-4">Opening Hours</h3>
            <div className="space-y-2 font-sans text-sm text-muted-foreground">
              <p><span className="text-foreground font-medium">Mon – Fri</span><br />7:00 AM – 11:00 PM</p>
              <p><span className="text-foreground font-medium">Sat – Sun</span><br />8:00 AM – 12:00 AM</p>
            </div>
          </div>

          {/* Location */}
          <div className="text-center">
            <div className="w-14 h-14 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center">
              <MapPin className="w-6 h-6 text-gold" />
            </div>
            <h3 className="font-serif text-xl text-foreground font-medium mb-4">Location</h3>
            <p className="font-sans text-sm text-muted-foreground leading-relaxed">
              9th St NW &amp; O St NW<br />
              Washington, DC<br />
              <span className="text-foreground text-xs mt-2 inline-block">Near Walter E. Washington Convention Center</span>
            </p>
          </div>

          {/* Contact */}
          <div className="text-center">
            <div className="w-14 h-14 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center">
              <Phone className="w-6 h-6 text-gold" />
            </div>
            <h3 className="font-serif text-xl text-foreground font-medium mb-4">Contact</h3>
            <div className="space-y-2 font-sans text-sm text-muted-foreground">
              <p>info@genikacafe.com</p>
              <p>(202) 555-0142</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisitSection;

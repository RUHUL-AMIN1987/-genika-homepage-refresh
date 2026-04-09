import heroImage from "@/assets/hero-cafe.jpg";

const HeroSection = () => {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Genika Café interior with warm lighting and fresh pastries"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-dark-brown/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
        <p className="font-sans text-gold-light text-sm tracking-[0.35em] uppercase mb-6 animate-fade-up">
          Coffeehouse by Day • Tavern by Night
        </p>
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-primary-foreground font-medium leading-tight mb-6 animate-fade-up" style={{ animationDelay: '0.15s' }}>
          A Taste of Comfort<br />& Elegance
        </h1>
        <p className="font-sans text-primary-foreground/80 text-lg md:text-xl leading-relaxed mb-10 max-w-xl mx-auto animate-fade-up" style={{ animationDelay: '0.3s' }}>
          Specialty Coffee from around the world, handcrafted cocktails, and a
          welcoming gathering place in the heart of Washington, DC.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: '0.45s' }}>
          <a
            href="#menu"
            className="px-8 py-3.5 bg-gold text-primary-foreground font-sans text-sm font-medium tracking-wider uppercase rounded-sm hover:bg-gold-light transition-colors duration-300"
          >
            Explore Menu
          </a>
          <a
            href="#reserve"
            className="px-8 py-3.5 border border-primary-foreground/40 text-primary-foreground font-sans text-sm font-medium tracking-wider uppercase rounded-sm hover:bg-primary-foreground/10 transition-colors duration-300"
          >
            Reserve a Table
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-px h-12 bg-primary-foreground/30" />
      </div>
    </section>
  );
};

export default HeroSection;

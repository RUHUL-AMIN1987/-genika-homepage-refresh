const ReservationCTA = () => {
  return (
    <section id="reserve" className="relative py-24 lg:py-32 bg-dark-brown overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-gold/5 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-gold/5 translate-x-1/3 translate-y-1/3" />

      <div className="relative container mx-auto px-6 lg:px-12 text-center">
        <p className="font-sans text-gold-light text-sm tracking-[0.3em] uppercase mb-4">Reservations</p>
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-primary-foreground font-medium leading-snug mb-6">
          Your Table Awaits
        </h2>
        <p className="font-sans text-primary-foreground/70 text-base md:text-lg leading-relaxed max-w-lg mx-auto mb-10">
          Whether it's your morning ritual or an evening gathering with friends,
          we'd love to welcome you. Reserve your spot today.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#"
            className="px-10 py-4 bg-gold text-primary-foreground font-sans text-sm font-medium tracking-wider uppercase rounded-sm hover:bg-gold-light transition-colors duration-300"
          >
            Reserve a Table
          </a>
          <a
            href="tel:2025550142"
            className="px-10 py-4 border border-primary-foreground/30 text-primary-foreground font-sans text-sm font-medium tracking-wider uppercase rounded-sm hover:bg-primary-foreground/10 transition-colors duration-300"
          >
            Call Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default ReservationCTA;

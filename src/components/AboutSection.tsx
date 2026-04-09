import coffeeArt from "@/assets/coffee-art.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-sm shadow-elevated">
              <img
                src={coffeeArt}
                alt="Beautifully crafted latte art at Genika Café"
                className="w-full h-full object-cover"
                loading="lazy"
                width={800}
                height={800}
              />
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-gold/30 rounded-sm -z-10" />
          </div>

          {/* Text */}
          <div>
            <p className="font-sans text-gold text-sm tracking-[0.3em] uppercase mb-4">Our Story</p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground font-medium leading-snug mb-8">
              Where Every Cup<br />Feels Like Home
            </h2>
            <div className="space-y-5 text-muted-foreground font-sans text-base leading-relaxed">
              <p>
                At Genika Café, we source coffee from some of the most respected
                coffee-growing regions around the world. Each bean is chosen for its
                unique flavour profile and roasted to highlight its natural characteristics.
              </p>
              <p>
                Located just steps from the Walter E. Washington Convention Center,
                Genika Café is a destination for locals and visitors seeking exceptional
                coffee and a relaxed tavern atmosphere.
              </p>
            </div>
            <div className="mt-10 pt-8 border-t border-border">
              <div className="grid grid-cols-3 gap-6 text-center">
                <div>
                  <span className="block font-serif text-3xl text-foreground font-medium">12+</span>
                  <span className="text-sm text-muted-foreground font-sans mt-1">Origins</span>
                </div>
                <div>
                  <span className="block font-serif text-3xl text-foreground font-medium">100%</span>
                  <span className="text-sm text-muted-foreground font-sans mt-1">Specialty</span>
                </div>
                <div>
                  <span className="block font-serif text-3xl text-foreground font-medium">Daily</span>
                  <span className="text-sm text-muted-foreground font-sans mt-1">Fresh Roast</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

import pourOver from "@/assets/pour-over.jpg";
import frenchPress from "@/assets/french-press.jpg";
import espresso from "@/assets/espresso.jpg";
import dripCoffee from "@/assets/drip-coffee.jpg";

const brewMethods = [
  { name: "Pour Over", description: "Slow extraction for clean, bright flavors", image: pourOver },
  { name: "French Press", description: "Full-bodied, rich and aromatic", image: frenchPress },
  { name: "Espresso", description: "Intense, concentrated perfection", image: espresso },
  { name: "Drip Coffee", description: "Classic comfort in every cup", image: dripCoffee },
];

const CoffeeExperience = () => {
  return (
    <section id="experience" className="py-24 lg:py-32 bg-secondary">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-sans text-gold text-sm tracking-[0.3em] uppercase mb-4">The Experience</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground font-medium leading-snug mb-6">
            Take the Experience Home
          </h2>
          <p className="font-sans text-muted-foreground text-white leading-relaxed">
            Genika Coffee offers specialty coffee beans for home brewing.
            Choose your preferred method and savor every sip.
          </p>
        </div>

        {/* Brew Methods Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {brewMethods.map((method) => (
            <div key={method.name} className="group cursor-pointer">
              <div className="aspect-[3/4] overflow-hidden rounded-sm shadow-soft mb-4">
                <img
                  src={method.image}
                  alt={`${method.name} brewing at Genika Café`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  width={800}
                  height={600}
                />
              </div>
              <h3 className="font-serif text-lg text-foreground font-medium mb-1">{method.name}</h3>
              <p className="font-sans text-sm text-muted-foreground">{method.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoffeeExperience;

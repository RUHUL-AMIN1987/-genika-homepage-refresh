import coffeeImg from "@/assets/pour-over.jpg";
import sandwichImg from "@/assets/sandwich.jpg";
import tavernImg from "@/assets/evening-tavern.jpg";

const menuCategories = [
  {
    title: "Morning Coffee",
    description: "Start your day with expertly crafted espresso drinks, pour overs, and single origin brews.",
    image: coffeeImg,
  },
  {
    title: "Sandwiches & Bites",
    description: "Enjoy fresh sandwiches and light bites throughout the afternoon, made with locally sourced ingredients.",
    image: sandwichImg,
  },
  {
    title: "Evening Tavern",
    description: "Relax with beer, wine, or a classic cocktail as the café transforms into an intimate tavern.",
    image: tavernImg,
  },
];

const MenuSection = () => {
  return (
    <section id="menu" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-sans text-gold text-sm tracking-[0.3em] uppercase mb-4">Our Menu</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground font-medium leading-snug mb-6">
            A Place for Coffee, Food<br />and Conversation
          </h2>
        </div>

        {/* Menu Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {menuCategories.map((item) => (
            <div key={item.title} className="group">
              <div className="aspect-[4/3] overflow-hidden rounded-sm shadow-soft mb-6">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  width={800}
                  height={600}
                />
              </div>
              <h3 className="font-serif text-2xl text-foreground font-medium mb-3">{item.title}</h3>
              <p className="font-sans text-muted-foreground text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <a
            href="#"
            className="inline-flex items-center px-8 py-3.5 bg-primary text-primary-foreground font-sans text-sm font-medium tracking-wider uppercase rounded-sm hover:bg-soft-brown/90 transition-colors duration-300"
          >
            Explore the Full Menu
          </a>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;

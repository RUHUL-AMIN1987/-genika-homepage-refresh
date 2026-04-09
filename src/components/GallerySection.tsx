import cafeInterior from "@/assets/cafe-interior.jpg";
import heroImg from "@/assets/hero-cafe.jpg";
import coffeeArt from "@/assets/coffee-art.jpg";
import frenchPress from "@/assets/french-press.jpg";

const images = [
  { src: cafeInterior, alt: "Cozy café interior with exposed brick and warm lights", span: "md:col-span-2 md:row-span-2" },
  { src: heroImg, alt: "Genika Café coffee and pastries", span: "" },
  { src: coffeeArt, alt: "Latte art at Genika Café", span: "" },
  { src: frenchPress, alt: "French press coffee with morning light", span: "md:col-span-2" },
];

const GallerySection = () => {
  return (
    <section className="py-24 lg:py-32 bg-secondary">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-sans text-gold text-sm tracking-[0.3em] uppercase mb-4">Gallery</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground font-medium leading-snug">
            The Genika Experience
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[220px]">
          {images.map((img, i) => (
            <div key={i} className={`overflow-hidden rounded-sm ${img.span}`}>
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;

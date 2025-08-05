import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-lifestyle.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[70vh] bg-gradient-hero overflow-hidden">
      <div className="container mx-auto px-4 h-full">
        <div className="grid md:grid-cols-2 gap-8 items-center min-h-[70vh]">
          {/* Text Content */}
          <div className="space-y-6 z-10 relative">
            <h1 className="font-playfair text-4xl md:text-6xl font-bold text-foreground leading-tight">
              Embrace
              <span className="block text-primary font-playfair italic">
                Luxurious
              </span>
              Comfort
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground font-inter leading-relaxed max-w-md">
              Discover our exquisite collection of premium satin sleepwear designed 
              for the modern woman who values comfort and elegance.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button variant="hero" size="lg" className="text-base px-8 py-3">
                Shop Collection
              </Button>
              <Button variant="luxury" size="lg" className="text-base px-8 py-3">
                Explore Styles
              </Button>
            </div>

            <div className="flex items-center space-x-6 pt-8">
              <div className="text-center">
                <div className="font-playfair text-2xl font-semibold text-primary">500+</div>
                <div className="text-sm text-muted-foreground font-inter">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="font-playfair text-2xl font-semibold text-primary">4.9</div>
                <div className="text-sm text-muted-foreground font-inter">★★★★★ Rating</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-elegant">
              <img
                src={heroImage}
                alt="Luxurious satin sleepwear lifestyle"
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent"></div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-card p-4 rounded-full shadow-glow border border-primary/20">
              <div className="text-center">
                <div className="font-playfair text-lg font-semibold text-primary">Free</div>
                <div className="text-xs text-muted-foreground font-inter">Shipping</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import lifestyleImage from "@/assets/lifestyle-1.jpg";

const ShopTheLook = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const looks = [
    {
      id: 1,
      title: "Morning Elegance",
      description: "Perfect for those peaceful morning moments",
      image: lifestyleImage,
      products: [
        { name: "Nude Silk Nightgown", price: 199, position: { x: "30%", y: "40%" } },
        { name: "Rose Gold Slippers", price: 89, position: { x: "25%", y: "80%" } }
      ]
    },
    {
      id: 2,
      title: "Cozy Evening",
      description: "Unwind in style after a long day",
      image: "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=800&h=1000&fit=crop",
      products: [
        { name: "Blush Pajama Set", price: 189, position: { x: "40%", y: "35%" } },
        { name: "Silk Eye Mask", price: 45, position: { x: "45%", y: "25%" } }
      ]
    },
    {
      id: 3,
      title: "Weekend Luxury",
      description: "Indulgent comfort for lazy weekends",
      image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=800&h=1000&fit=crop",
      products: [
        { name: "Satin Robe", price: 149, position: { x: "50%", y: "45%" } },
        { name: "Comfort Slippers", price: 69, position: { x: "35%", y: "75%" } }
      ]
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % looks.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + looks.length) % looks.length);
  };

  return (
    <section className="py-16 bg-gradient-soft">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
            Shop the Look
          </h2>
          <p className="text-muted-foreground font-inter text-lg max-w-2xl mx-auto">
            Get inspired by our curated lifestyle looks and shop complete outfits
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image Side */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-elegant">
                <img
                  src={looks[currentSlide].image}
                  alt={looks[currentSlide].title}
                  className="w-full h-[600px] object-cover"
                />
                
                {/* Product Hotspots */}
                {looks[currentSlide].products.map((product, index) => (
                  <div
                    key={index}
                    className="absolute group cursor-pointer"
                    style={{
                      left: product.position.x,
                      top: product.position.y,
                      transform: "translate(-50%, -50%)"
                    }}
                  >
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow-glow animate-pulse">
                      <Plus className="h-3 w-3 text-primary-foreground" />
                    </div>
                    
                    {/* Product Tooltip */}
                    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-card p-3 rounded-lg shadow-elegant opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap z-10">
                      <div className="font-inter text-sm font-medium text-foreground">
                        {product.name}
                      </div>
                      <div className="font-playfair text-primary font-semibold">
                        ${product.price}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Content Side */}
            <div className="space-y-6">
              <div>
                <h3 className="font-playfair text-2xl md:text-3xl font-bold text-foreground mb-3">
                  {looks[currentSlide].title}
                </h3>
                <p className="text-muted-foreground font-inter text-lg leading-relaxed">
                  {looks[currentSlide].description}
                </p>
              </div>

              {/* Products List */}
              <div className="space-y-4">
                <h4 className="font-playfair text-lg font-semibold text-foreground">
                  Complete the Look:
                </h4>
                {looks[currentSlide].products.map((product, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-card rounded-lg shadow-soft">
                    <div>
                      <div className="font-inter font-medium text-foreground">
                        {product.name}
                      </div>
                      <div className="font-playfair text-primary font-semibold">
                        ${product.price}
                      </div>
                    </div>
                    <Button variant="hero" size="sm">
                      Add to Cart
                    </Button>
                  </div>
                ))}
              </div>

              <Button variant="luxury" size="lg" className="w-full">
                Shop Complete Look - ${looks[currentSlide].products.reduce((sum, p) => sum + p.price, 0)}
              </Button>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center space-x-4 mt-8">
            <Button
              variant="ghost"
              size="icon"
              onClick={prevSlide}
              className="rounded-full hover:bg-primary hover:text-primary-foreground"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>

            <div className="flex space-x-2">
              {looks.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentSlide ? "bg-primary" : "bg-border"
                  }`}
                />
              ))}
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={nextSlide}
              className="rounded-full hover:bg-primary hover:text-primary-foreground"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShopTheLook;
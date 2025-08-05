import { Button } from "@/components/ui/button";
import { Heart, ShoppingBag } from "lucide-react";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";

const ProductGrid = () => {
  const products = [
    {
      id: 1,
      name: "Blush Silk Pajama Set",
      price: 189,
      originalPrice: 220,
      image: product1,
      colors: ["Blush", "Nude", "Rose Gold"],
      badge: "Best Seller"
    },
    {
      id: 2,
      name: "Luxe Satin Robe",
      price: 149,
      image: product2,
      colors: ["Nude", "Champagne", "Pearl"],
      badge: null
    },
    {
      id: 3,
      name: "Rose Gold Camisole Set",
      price: 129,
      image: product3,
      colors: ["Rose Gold", "Blush", "Cream"],
      badge: "New"
    },
    {
      id: 4,
      name: "Silk Sleep Dress",
      price: 199,
      image: product1, // Reusing for demo
      colors: ["Midnight", "Pearl", "Blush"],
      badge: null
    },
    {
      id: 5,
      name: "Comfort Lounge Set",
      price: 169,
      originalPrice: 199,
      image: product2, // Reusing for demo
      colors: ["Nude", "Camel", "Ivory"],
      badge: "Sale"
    },
    {
      id: 6,
      name: "Premium Silk Shorts",
      price: 89,
      image: product3, // Reusing for demo
      colors: ["Rose Gold", "Blush", "Nude"],
      badge: null
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
            New Arrivals
          </h2>
          <p className="text-muted-foreground font-inter text-lg max-w-2xl mx-auto">
            The latest additions to our luxurious sleepwear collection
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div 
              key={product.id}
              className="group relative bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-elegant transition-all duration-500 hover:-translate-y-2"
            >
              {/* Badge */}
              {product.badge && (
                <div className="absolute top-4 left-4 z-10">
                  <span className={`px-3 py-1 rounded-full text-xs font-inter font-semibold ${
                    product.badge === "Sale" ? "bg-destructive text-destructive-foreground" :
                    product.badge === "New" ? "bg-primary text-primary-foreground" :
                    "bg-accent text-accent-foreground"
                  }`}>
                    {product.badge}
                  </span>
                </div>
              )}

              {/* Product Image */}
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-foreground/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex space-x-3">
                    <Button size="icon" variant="secondary" className="rounded-full shadow-elegant">
                      <Heart className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="hero" className="rounded-full shadow-glow">
                      <ShoppingBag className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <h3 className="font-playfair text-lg font-semibold text-foreground mb-2">
                  {product.name}
                </h3>
                
                {/* Colors */}
                <div className="flex space-x-2 mb-3">
                  {product.colors.slice(0, 3).map((color, colorIndex) => (
                    <div
                      key={colorIndex}
                      className="w-4 h-4 rounded-full border-2 border-border"
                      style={{
                        backgroundColor: 
                          color === "Blush" ? "hsl(350, 50%, 88%)" :
                          color === "Nude" ? "hsl(25, 25%, 85%)" :
                          color === "Rose Gold" ? "hsl(15, 35%, 65%)" :
                          color === "Champagne" ? "hsl(45, 30%, 85%)" :
                          color === "Pearl" ? "hsl(0, 0%, 95%)" :
                          color === "Cream" ? "hsl(32, 30%, 95%)" :
                          color === "Midnight" ? "hsl(220, 50%, 20%)" :
                          color === "Camel" ? "hsl(30, 40%, 70%)" :
                          color === "Ivory" ? "hsl(60, 20%, 95%)" :
                          "hsl(var(--muted))"
                      }}
                    />
                  ))}
                  {product.colors.length > 3 && (
                    <span className="text-xs text-muted-foreground font-inter">
                      +{product.colors.length - 3}
                    </span>
                  )}
                </div>

                {/* Price */}
                <div className="flex items-center space-x-2">
                  <span className="font-playfair text-xl font-semibold text-foreground">
                    ${product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-muted-foreground line-through font-inter">
                      ${product.originalPrice}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="luxury" size="lg" className="px-8">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
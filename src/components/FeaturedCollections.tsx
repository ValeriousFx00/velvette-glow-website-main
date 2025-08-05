import { Button } from "@/components/ui/button";

const FeaturedCollections = () => {
  const collections = [
    {
      title: "Silk Essentials",
      description: "Timeless pieces crafted from the finest mulberry silk",
      image: "https://images.unsplash.com/photo-1721322800607-8c38375eef04?w=800&h=600&fit=crop",
      items: "12 items"
    },
    {
      title: "Rose Gold Luxury",
      description: "Elegant designs with rose gold accents",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop",
      items: "8 items"
    },
    {
      title: "Comfort Lounge",
      description: "Perfect for relaxing evenings and cozy mornings",
      image: "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=800&h=600&fit=crop",
      items: "15 items"
    }
  ];

  return (
    <section className="py-16 bg-gradient-soft">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
            Featured Collections
          </h2>
          <p className="text-muted-foreground font-inter text-lg max-w-2xl mx-auto">
            Discover our carefully curated collections designed to elevate your comfort and style
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <div 
              key={index}
              className="group relative bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-elegant transition-all duration-500 hover:-translate-y-2"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-playfair text-xl font-semibold text-foreground">
                    {collection.title}
                  </h3>
                  <span className="text-sm text-primary font-inter font-medium">
                    {collection.items}
                  </span>
                </div>
                
                <p className="text-muted-foreground font-inter mb-4 leading-relaxed">
                  {collection.description}
                </p>
                
                <Button 
                  variant="luxury" 
                  className="w-full group-hover:bg-gradient-rose group-hover:text-primary-foreground"
                >
                  Explore Collection
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;
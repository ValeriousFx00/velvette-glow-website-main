import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Mitchell",
      location: "Los Angeles, CA",
      rating: 5,
      text: "The silk pajama set from Velvette Glow has completely transformed my sleep routine. The quality is exceptional and the comfort is unmatched. I feel so elegant wearing them!",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Emma Rodriguez",
      location: "New York, NY",
      rating: 5,
      text: "I've never felt more luxurious than when I'm wearing my Velvette Glow nightgown. The satin feels incredible against my skin and the rose gold details are gorgeous.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Jessica Chen",
      location: "San Francisco, CA",
      rating: 5,
      text: "The attention to detail in every piece is remarkable. From the elegant packaging to the premium fabrics, Velvette Glow truly understands luxury sleepwear.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground font-inter text-lg max-w-2xl mx-auto">
            Hear from the women who have transformed their sleep experience with Velvette Glow
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-card p-8 rounded-2xl shadow-soft hover:shadow-elegant transition-all duration-300 border border-border"
            >
              {/* Stars */}
              <div className="flex space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-foreground font-inter leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>

              {/* Customer Info */}
              <div className="flex items-center space-x-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
                />
                <div>
                  <div className="font-playfair font-semibold text-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground font-inter">
                    {testimonial.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 bg-gradient-soft p-8 rounded-2xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="font-playfair text-3xl font-bold text-primary mb-2">4.9</div>
              <div className="text-sm text-muted-foreground font-inter">Average Rating</div>
            </div>
            <div>
              <div className="font-playfair text-3xl font-bold text-primary mb-2">500+</div>
              <div className="text-sm text-muted-foreground font-inter">Happy Customers</div>
            </div>
            <div>
              <div className="font-playfair text-3xl font-bold text-primary mb-2">98%</div>
              <div className="text-sm text-muted-foreground font-inter">Satisfaction Rate</div>
            </div>
            <div>
              <div className="font-playfair text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-sm text-muted-foreground font-inter">Customer Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
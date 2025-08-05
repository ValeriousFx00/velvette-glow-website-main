import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  return (
    <footer className="bg-gradient-soft border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-playfair text-2xl font-bold text-foreground">
              Velvette Glow
            </h3>
            <p className="text-muted-foreground font-inter leading-relaxed">
              Luxury satin sleepwear designed for the modern woman who values comfort, elegance, and quality.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="hover:text-primary">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-primary">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-primary">
                <Twitter className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-playfair text-lg font-semibold text-foreground">
              Quick Links
            </h4>
            <nav className="space-y-3">
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors font-inter">
                New Arrivals
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors font-inter">
                Collections
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors font-inter">
                Size Guide
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors font-inter">
                Care Instructions
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors font-inter">
                Gift Cards
              </a>
            </nav>
          </div>

          {/* Customer Care */}
          <div className="space-y-4">
            <h4 className="font-playfair text-lg font-semibold text-foreground">
              Customer Care
            </h4>
            <nav className="space-y-3">
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors font-inter">
                Contact Us
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors font-inter">
                Shipping & Returns
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors font-inter">
                FAQ
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors font-inter">
                Privacy Policy
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors font-inter">
                Terms of Service
              </a>
            </nav>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="font-playfair text-lg font-semibold text-foreground">
              Stay Connected
            </h4>
            <p className="text-muted-foreground font-inter text-sm">
              Subscribe to receive exclusive offers and style updates
            </p>
            <div className="space-y-3">
              <Input 
                type="email" 
                placeholder="Enter your email"
                className="bg-background border-border"
              />
              <Button variant="hero" className="w-full">
                Subscribe
              </Button>
            </div>
            
            {/* Contact Info */}
            <div className="space-y-2 pt-4">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span className="text-sm font-inter">hello@velvetteglow.com</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span className="text-sm font-inter">1-800-VELVETTE</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span className="text-sm font-inter">Los Angeles, CA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-muted-foreground font-inter text-sm">
            © 2024 Velvette Glow. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors font-inter text-sm">
              Privacy
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors font-inter text-sm">
              Terms
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors font-inter text-sm">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
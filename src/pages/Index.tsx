import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturedCollections from "@/components/FeaturedCollections";
import ProductGrid from "@/components/ProductGrid";
import ShopTheLook from "@/components/ShopTheLook";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <FeaturedCollections />
        <ProductGrid />
        <ShopTheLook />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

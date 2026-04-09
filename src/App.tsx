import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/sections/HeroSection';
import { ServicesSection } from '@/sections/ServicesSection';
import { ProductsSection } from '@/sections/ProductsSection';
import { PricingSection } from '@/sections/PricingSection';
import { CTABanner } from '@/sections/CTABanner';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <ProductsSection />
        <PricingSection />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}

export default App;

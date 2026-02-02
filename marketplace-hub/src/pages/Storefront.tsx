import { StorefrontLayout } from '@/layouts/StorefrontLayout';
import { HeroSection } from '@/components/storefront/HeroSection';
import { CategoryBar } from '@/components/storefront/CategoryBar';
import { ProductGrid } from '@/components/storefront/ProductGrid';

const Storefront = () => {
  return (
    <StorefrontLayout>
      <HeroSection />
      <CategoryBar />
      <ProductGrid />
    </StorefrontLayout>
  );
};

export default Storefront;

import { ProductCard } from './ProductCard';
import { useProducts } from '@/hooks/useProducts';
import { Skeleton } from '@/components/ui/skeleton';

// Fallback demo products when database is empty
const demoProducts = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones Pro',
    price: 89.99,
    originalPrice: 129.99,
    rating: 4.8,
    reviews: 2341,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    seller: 'TechGear Pro',
    badge: 'Best Seller',
  },
  {
    id: '2',
    name: 'Minimalist Leather Wallet',
    price: 45.00,
    rating: 4.9,
    reviews: 892,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop',
    seller: 'Artisan Goods',
  },
  {
    id: '3',
    name: 'Smart Watch Series X',
    price: 299.99,
    originalPrice: 349.99,
    rating: 4.7,
    reviews: 5621,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    seller: 'Digital Life',
    badge: '-15%',
  },
  {
    id: '4',
    name: 'Organic Cotton Hoodie',
    price: 68.00,
    rating: 4.6,
    reviews: 1243,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop',
    seller: 'EcoWear',
  },
  {
    id: '5',
    name: 'Ceramic Pour-Over Coffee Set',
    price: 54.99,
    rating: 4.9,
    reviews: 678,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop',
    seller: 'Home Artisans',
  },
  {
    id: '6',
    name: 'Portable Bluetooth Speaker',
    price: 79.99,
    originalPrice: 99.99,
    rating: 4.5,
    reviews: 3421,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
    seller: 'SoundWave',
    badge: 'New',
  },
  {
    id: '7',
    name: 'Handcrafted Ceramic Vase',
    price: 42.00,
    rating: 4.8,
    reviews: 456,
    image: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=400&h=400&fit=crop',
    seller: 'Clay & Co',
  },
  {
    id: '8',
    name: 'Premium Yoga Mat',
    price: 65.00,
    rating: 4.7,
    reviews: 1892,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop',
    seller: 'FitLife',
  },
];

export const ProductGrid = () => {
  const { data: products, isLoading, error } = useProducts();

  // Use demo products if no real products exist
  const displayProducts = products && products.length > 0 
    ? products.map(p => ({
        id: p.id,
        name: p.name,
        price: Number(p.price),
        rating: 4.5,
        reviews: Math.floor(Math.random() * 1000) + 100,
        image: p.image_url || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
        seller: 'Seller',
      }))
    : demoProducts;

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-display text-3xl font-bold text-foreground">Trending Now</h2>
            <p className="text-muted-foreground mt-1">Discover what's popular this week</p>
          </div>
          <a href="#" className="text-primary font-semibold hover:underline">
            View All →
          </a>
        </div>
        
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-square rounded-2xl" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {displayProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProductCard {...product} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

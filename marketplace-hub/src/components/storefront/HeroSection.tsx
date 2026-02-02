import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-hero opacity-10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
      
      {/* Floating elements */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }} />

      <div className="container mx-auto px-4 py-20 relative">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6 animate-fade-in">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">New arrivals every week</span>
          </div>
          
          <h1 className="font-display text-5xl md:text-7xl font-extrabold leading-tight mb-6 animate-slide-up">
            Discover 
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent"> Unique </span>
            Products from Top Sellers
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-xl animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Join thousands of buyers and sellers in our thriving marketplace. Quality products, trusted vendors, seamless experience.
          </p>
          
          <div className="flex flex-wrap gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Button variant="hero" size="xl">
              Shop Now
              <ArrowRight className="h-5 w-5 ml-1" />
            </Button>
            <Button variant="outline" size="xl">
              Become a Seller
            </Button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t animate-fade-in" style={{ animationDelay: '0.3s' }}>
            {[
              { value: '50K+', label: 'Products' },
              { value: '2K+', label: 'Sellers' },
              { value: '100K+', label: 'Happy Customers' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-3xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

import { Laptop, Shirt, Home, Sparkles, Palette, BookOpen, Dumbbell, Car } from 'lucide-react';
import { cn } from '@/lib/utils';

const categories = [
  { name: 'Electronics', icon: Laptop },
  { name: 'Fashion', icon: Shirt },
  { name: 'Home & Living', icon: Home },
  { name: 'Beauty', icon: Sparkles },
  { name: 'Art', icon: Palette },
  { name: 'Books', icon: BookOpen },
  { name: 'Sports', icon: Dumbbell },
  { name: 'Automotive', icon: Car },
];

export const CategoryBar = () => {
  return (
    <section className="py-8 border-b bg-card">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <button
                key={category.name}
                className={cn(
                  "flex flex-col items-center gap-2 min-w-[80px] p-3 rounded-xl transition-all duration-200",
                  "hover:bg-primary/10 hover:scale-105 group"
                )}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="p-3 rounded-xl bg-secondary group-hover:bg-primary/10 transition-colors">
                  <Icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground whitespace-nowrap">
                  {category.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

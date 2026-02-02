const products = [
  { name: 'Wireless Headphones Pro', sales: 234, revenue: 21036, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80&h=80&fit=crop' },
  { name: 'Smart Watch Series X', sales: 187, revenue: 56113, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=80&h=80&fit=crop' },
  { name: 'Leather Wallet', sales: 156, revenue: 7020, image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=80&h=80&fit=crop' },
  { name: 'Bluetooth Speaker', sales: 142, revenue: 11342, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=80&h=80&fit=crop' },
];

export const TopProducts = () => {
  const maxSales = Math.max(...products.map(p => p.sales));
  
  return (
    <div className="bg-card rounded-2xl border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display text-lg font-bold text-foreground">Top Products</h3>
        <a href="#" className="text-sm text-primary font-semibold hover:underline">View All</a>
      </div>
      
      <div className="space-y-4">
        {products.map((product, index) => (
          <div key={product.name} className="flex items-center gap-4">
            <span className="text-sm font-bold text-muted-foreground w-6">{index + 1}</span>
            <img 
              src={product.image} 
              alt={product.name}
              className="h-12 w-12 rounded-xl object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-foreground truncate">{product.name}</p>
              <p className="text-sm text-muted-foreground">{product.sales} sales</p>
            </div>
            <div className="text-right">
              <p className="font-display font-bold text-foreground">${product.revenue.toLocaleString()}</p>
              <div className="w-20 h-1.5 bg-secondary rounded-full mt-2 overflow-hidden">
                <div 
                  className="h-full gradient-accent rounded-full"
                  style={{ width: `${(product.sales / maxSales) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

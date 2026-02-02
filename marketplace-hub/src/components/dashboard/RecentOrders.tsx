import { cn } from '@/lib/utils';

const orders = [
  { id: '#ORD-7291', customer: 'Sarah Wilson', product: 'Wireless Headphones', amount: 89.99, status: 'completed', date: '2 hours ago' },
  { id: '#ORD-7290', customer: 'Mike Chen', product: 'Smart Watch', amount: 299.99, status: 'processing', date: '4 hours ago' },
  { id: '#ORD-7289', customer: 'Emily Davis', product: 'Leather Wallet', amount: 45.00, status: 'shipped', date: '6 hours ago' },
  { id: '#ORD-7288', customer: 'James Brown', product: 'Yoga Mat', amount: 65.00, status: 'completed', date: '8 hours ago' },
  { id: '#ORD-7287', customer: 'Lisa Anderson', product: 'Coffee Set', amount: 54.99, status: 'pending', date: '1 day ago' },
];

const statusStyles: Record<string, string> = {
  completed: 'bg-success/10 text-success',
  processing: 'bg-accent/10 text-accent',
  shipped: 'bg-primary/10 text-primary',
  pending: 'bg-muted text-muted-foreground',
};

export const RecentOrders = () => {
  return (
    <div className="bg-card rounded-2xl border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display text-lg font-bold text-foreground">Recent Orders</h3>
        <a href="#" className="text-sm text-primary font-semibold hover:underline">View All</a>
      </div>
      
      <div className="space-y-4">
        {orders.map((order) => (
          <div 
            key={order.id}
            className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-semibold text-sm">
                {order.customer.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <p className="font-semibold text-foreground">{order.customer}</p>
                <p className="text-sm text-muted-foreground">{order.product}</p>
              </div>
            </div>
            
            <div className="text-right">
              <p className="font-display font-bold text-foreground">${order.amount.toFixed(2)}</p>
              <span className={cn(
                "inline-block px-2 py-0.5 rounded-full text-xs font-medium capitalize mt-1",
                statusStyles[order.status]
              )}>
                {order.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

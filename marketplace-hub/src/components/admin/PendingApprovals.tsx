import { Button } from '@/components/ui/button';
import { Check, X } from 'lucide-react';

const approvals = [
  { id: 1, type: 'Vendor', name: 'Tech Galaxy Store', email: 'contact@techgalaxy.com', date: '2 hours ago', avatar: 'TG' },
  { id: 2, type: 'Product', name: 'Premium Wireless Earbuds', seller: 'AudioMax', date: '4 hours ago', avatar: 'AM' },
  { id: 3, type: 'Vendor', name: 'Fashion Hub', email: 'info@fashionhub.com', date: '6 hours ago', avatar: 'FH' },
  { id: 4, type: 'Product', name: 'Organic Skincare Set', seller: 'GlowNatural', date: '8 hours ago', avatar: 'GN' },
];

export const PendingApprovals = () => {
  return (
    <div className="bg-card rounded-2xl border p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-display text-lg font-bold text-foreground">Pending Approvals</h3>
          <p className="text-sm text-muted-foreground">{approvals.length} items need review</p>
        </div>
        <a href="#" className="text-sm text-primary font-semibold hover:underline">View All</a>
      </div>
      
      <div className="space-y-4">
        {approvals.map((item) => (
          <div 
            key={item.id}
            className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl gradient-hero flex items-center justify-center text-primary-foreground font-bold">
                {item.avatar}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-accent/10 text-accent">
                    {item.type}
                  </span>
                  <span className="text-xs text-muted-foreground">{item.date}</span>
                </div>
                <p className="font-semibold text-foreground mt-1">{item.name}</p>
                <p className="text-sm text-muted-foreground">
                  {item.email || `by ${item.seller}`}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="h-9 w-9 text-destructive hover:bg-destructive/10">
                <X className="h-4 w-4" />
              </Button>
              <Button variant="seller" size="icon" className="h-9 w-9">
                <Check className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

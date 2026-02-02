import { cn } from '@/lib/utils';
import { Star, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';

const vendors = [
  { id: 1, name: 'TechGear Pro', products: 156, sales: 4523, revenue: 89450, rating: 4.8, status: 'active', avatar: 'TP' },
  { id: 2, name: 'Fashion Forward', products: 342, sales: 8921, revenue: 156780, rating: 4.9, status: 'active', avatar: 'FF' },
  { id: 3, name: 'Home Essentials', products: 89, sales: 2341, revenue: 45670, rating: 4.6, status: 'active', avatar: 'HE' },
  { id: 4, name: 'Sports Zone', products: 234, sales: 5678, revenue: 98760, rating: 4.7, status: 'suspended', avatar: 'SZ' },
  { id: 5, name: 'Beauty Bliss', products: 178, sales: 6789, revenue: 123450, rating: 4.8, status: 'active', avatar: 'BB' },
];

const statusStyles: Record<string, string> = {
  active: 'bg-success/10 text-success',
  suspended: 'bg-destructive/10 text-destructive',
  pending: 'bg-accent/10 text-accent',
};

export const VendorsList = () => {
  return (
    <div className="bg-card rounded-2xl border overflow-hidden">
      <div className="p-6 border-b">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-bold text-foreground">Top Vendors</h3>
          <a href="#" className="text-sm text-primary font-semibold hover:underline">Manage All</a>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-secondary/50">
            <tr>
              <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">Vendor</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">Products</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">Sales</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">Revenue</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">Rating</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">Status</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground"></th>
            </tr>
          </thead>
          <tbody>
            {vendors.map((vendor) => (
              <tr key={vendor.id} className="border-t hover:bg-secondary/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl gradient-hero flex items-center justify-center text-primary-foreground font-bold text-sm">
                      {vendor.avatar}
                    </div>
                    <span className="font-semibold text-foreground">{vendor.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-muted-foreground">{vendor.products}</td>
                <td className="px-6 py-4 text-muted-foreground">{vendor.sales.toLocaleString()}</td>
                <td className="px-6 py-4 font-semibold text-foreground">${vendor.revenue.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span className="font-medium text-foreground">{vendor.rating}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "px-3 py-1 rounded-full text-xs font-semibold capitalize",
                    statusStyles[vendor.status]
                  )}>
                    {vendor.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

import { Users, Store, Package, DollarSign, TrendingUp, ShoppingBag } from 'lucide-react';
import { StatsCard } from '@/components/dashboard/StatsCard';

const metrics = [
  { title: 'Total Users', value: '24,589', change: 12.5, icon: Users, gradient: 'gradient-hero' },
  { title: 'Active Vendors', value: '1,247', change: 8.2, icon: Store, gradient: 'gradient-seller' },
  { title: 'Total Products', value: '52,891', change: 15.3, icon: Package, gradient: 'gradient-accent' },
  { title: 'Revenue', value: '$892,451', change: 23.1, icon: DollarSign, gradient: 'gradient-admin' },
];

export const AdminMetrics = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric) => (
        <StatsCard key={metric.title} {...metric} />
      ))}
    </div>
  );
};

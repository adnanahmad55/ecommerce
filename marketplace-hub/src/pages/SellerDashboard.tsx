import { DashboardLayout } from '@/layouts/DashboardLayout';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { RecentOrders } from '@/components/dashboard/RecentOrders';
import { SellerProductsTable } from '@/components/dashboard/SellerProductsTable';
import { SalesOverview } from '@/components/dashboard/SalesOverview';
import { DollarSign, ShoppingBag, Package, TrendingUp } from 'lucide-react';
import { useSellerProducts } from '@/hooks/useProducts';

const SellerDashboard = () => {
  const { data: products } = useSellerProducts();
  
  const sellerStats = [
    { title: 'Total Sales', value: '$12,426', change: 12.5, icon: DollarSign, gradient: 'gradient-seller' },
    { title: 'Orders', value: '156', change: 8.2, icon: ShoppingBag, gradient: 'gradient-accent' },
    { title: 'Products', value: String(products?.length || 0), change: products?.length ? 5.0 : 0, icon: Package, gradient: 'gradient-hero' },
    { title: 'Conversion', value: '3.2%', change: 4.1, icon: TrendingUp, gradient: 'gradient-admin' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">Seller Dashboard</h1>
          <p className="text-muted-foreground mt-1">Manage your products and track your sales.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sellerStats.map((stat) => (
            <StatsCard key={stat.title} {...stat} />
          ))}
        </div>

        {/* Sales Overview Charts */}
        <SalesOverview />

        {/* Products Table */}
        <SellerProductsTable />

        {/* Recent Orders */}
        <RecentOrders />
      </div>
    </DashboardLayout>
  );
};

export default SellerDashboard;

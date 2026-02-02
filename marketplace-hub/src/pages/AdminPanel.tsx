import { DashboardLayout } from '@/layouts/DashboardLayout';
import { AdminMetrics } from '@/components/admin/AdminMetrics';
import { PendingApprovals } from '@/components/admin/PendingApprovals';
import { VendorsList } from '@/components/admin/VendorsList';

const AdminPanel = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1">Platform overview and management tools.</p>
        </div>

        {/* Metrics */}
        <AdminMetrics />

        {/* Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <VendorsList />
          </div>
          <div>
            <PendingApprovals />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminPanel;

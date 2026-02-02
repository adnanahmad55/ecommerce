import { useRole } from '@/contexts/RoleContext';
import Storefront from './Storefront';
import SellerDashboard from './SellerDashboard';
import AdminPanel from './AdminPanel';

const Index = () => {
  const { role } = useRole();
 
  switch (role) {
    case 'seller':
      return <SellerDashboard />;
    case 'admin':
      return <AdminPanel />;
    default:
      return <Storefront />;
  }
};

export default Index;

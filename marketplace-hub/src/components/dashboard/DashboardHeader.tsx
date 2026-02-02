import { Bell, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useRole } from '@/contexts/RoleContext';
import { useAuth } from '@/hooks/useAuth';
import { AddProductDialog } from './AddProductDialog';

export const DashboardHeader = () => {
  const { role } = useRole();
  const { user, userRole } = useAuth();
  
  // Use actual user role if authenticated, otherwise use demo role
  const displayRole = user && userRole ? userRole : role;
  
  return (
    <header className="h-16 border-b bg-card flex items-center justify-between px-6">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative max-w-md w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search..." 
            className="pl-10 bg-secondary border-0"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        {(displayRole === 'seller' || role === 'seller') && (
          <AddProductDialog />
        )}
        
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full gradient-accent text-[10px] font-bold flex items-center justify-center text-white">
            5
          </span>
        </Button>
        
        <div className="flex items-center gap-3 ml-4 pl-4 border-l">
          <div className="h-9 w-9 rounded-full gradient-hero flex items-center justify-center text-white font-bold text-sm">
            {user?.email?.charAt(0).toUpperCase() || 'JD'}
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-foreground">
              {user?.email?.split('@')[0] || 'John Doe'}
            </p>
            <p className="text-xs text-muted-foreground capitalize">{displayRole}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

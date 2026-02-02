import { useAuth } from '@/hooks/useAuth';
import { useRole } from '@/contexts/RoleContext';
import { ShoppingBag, Store, Shield, LogIn } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';

type DemoRole = 'buyer' | 'seller' | 'admin';

const roles: { value: DemoRole; label: string; icon: React.ElementType; gradient: string }[] = [
  { value: 'buyer', label: 'Buyer', icon: ShoppingBag, gradient: 'gradient-accent' },
  { value: 'seller', label: 'Seller', icon: Store, gradient: 'gradient-seller' },
  { value: 'admin', label: 'Admin', icon: Shield, gradient: 'gradient-admin' },
];

export const RoleSwitcher = () => {
  const { role, setRole } = useRole();
  const { user, userRole } = useAuth();

  // If user is logged in, show their actual role indicator
  if (user && userRole) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground hidden sm:inline">Role:</span>
        <span className={cn(
          "px-3 py-1.5 rounded-full text-xs font-semibold capitalize",
          userRole === 'seller' ? 'gradient-seller text-white' :
          userRole === 'admin' ? 'gradient-admin text-white' :
          'gradient-accent text-white'
        )}>
          {userRole}
        </span>
      </div>
    );
  }

  // Demo mode role switcher for non-authenticated users
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1 p-1 bg-secondary rounded-full">
        {roles.map((r) => {
          const Icon = r.icon;
          const isActive = role === r.value;
          
          return (
            <button
              key={r.value}
              onClick={() => setRole(r.value)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                isActive 
                  ? `${r.gradient} text-white shadow-md` 
                  : "text-muted-foreground hover:text-foreground hover:bg-background/50"
              )}
            >
              <Icon className="h-4 w-4" />
              <span className="hidden sm:inline">{r.label}</span>
            </button>
          );
        })}
      </div>
      
      <Link to="/auth">
        <Button variant="outline" size="sm" className="gap-2">
          <LogIn className="h-4 w-4" />
          <span className="hidden sm:inline">Sign In</span>
        </Button>
      </Link>
    </div>
  );
};

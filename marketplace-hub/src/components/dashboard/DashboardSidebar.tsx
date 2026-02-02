import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  BarChart3, 
  Settings, 
  Users,
  MessageSquare,
  Wallet,
  Store,
  FileText,
  Bell,
  HelpCircle,
  LogOut
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useRole } from '@/contexts/RoleContext';
import { RoleSwitcher } from '@/components/RoleSwitcher';

interface NavItem {
  icon: React.ElementType;
  label: string;
  href: string;
  badge?: number;
}

const sellerNavItems: NavItem[] = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '#' },
  { icon: Package, label: 'Products', href: '#', badge: 24 },
  { icon: ShoppingBag, label: 'Orders', href: '#', badge: 5 },
  { icon: BarChart3, label: 'Analytics', href: '#' },
  { icon: Wallet, label: 'Earnings', href: '#' },
  { icon: MessageSquare, label: 'Messages', href: '#', badge: 3 },
  { icon: Settings, label: 'Store Settings', href: '#' },
];

const adminNavItems: NavItem[] = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '#' },
  { icon: Users, label: 'Users', href: '#' },
  { icon: Store, label: 'Vendors', href: '#', badge: 12 },
  { icon: Package, label: 'Products', href: '#' },
  { icon: ShoppingBag, label: 'Orders', href: '#' },
  { icon: FileText, label: 'Reports', href: '#' },
  { icon: Bell, label: 'Notifications', href: '#', badge: 8 },
  { icon: Settings, label: 'Settings', href: '#' },
];

export const DashboardSidebar = () => {
  const { role } = useRole();
  const navItems = role === 'admin' ? adminNavItems : sellerNavItems;
  const accentClass = role === 'admin' ? 'bg-primary text-primary-foreground' : 'bg-success text-success-foreground';

  return (
    <aside className="w-64 min-h-screen bg-card border-r flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b">
        <h1 className="font-display text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          MarketHub
        </h1>
        <p className="text-xs text-muted-foreground mt-1">
          {role === 'admin' ? 'Admin Panel' : 'Seller Dashboard'}
        </p>
      </div>

      {/* Role Switcher */}
      <div className="p-4 border-b">
        <RoleSwitcher />
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = index === 0;
            
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                    isActive 
                      ? accentClass
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <span className={cn(
                      "px-2 py-0.5 text-xs font-semibold rounded-full",
                      isActive 
                        ? "bg-white/20 text-inherit" 
                        : "bg-accent text-accent-foreground"
                    )}>
                      {item.badge}
                    </span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t space-y-1">
        <a
          href="#"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
        >
          <HelpCircle className="h-5 w-5" />
          <span>Help Center</span>
        </a>
        <a
          href="#"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all"
        >
          <LogOut className="h-5 w-5" />
          <span>Sign Out</span>
        </a>
      </div>
    </aside>
  );
};

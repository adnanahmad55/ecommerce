import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  title: string;
  value: string;
  change: number;
  icon: LucideIcon;
  gradient: string;
}

export const StatsCard = ({ title, value, change, icon: Icon, gradient }: StatsCardProps) => {
  const isPositive = change >= 0;
  
  return (
    <div className="bg-card rounded-2xl border p-6 card-hover">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <p className="font-display text-3xl font-bold text-foreground mt-2">{value}</p>
          <div className={cn(
            "flex items-center gap-1 mt-2 text-sm font-medium",
            isPositive ? "text-success" : "text-destructive"
          )}>
            {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
            <span>{Math.abs(change)}%</span>
            <span className="text-muted-foreground font-normal">vs last month</span>
          </div>
        </div>
        <div className={cn("p-3 rounded-xl", gradient)}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );
};

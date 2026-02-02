import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { useSellerProducts } from '@/hooks/useProducts';

const monthlySalesData = [
  { month: 'Jan', sales: 4200 },
  { month: 'Feb', sales: 3800 },
  { month: 'Mar', sales: 5100 },
  { month: 'Apr', sales: 4600 },
  { month: 'May', sales: 5800 },
  { month: 'Jun', sales: 7200 },
];

const chartConfig = {
  sales: {
    label: 'Sales',
    color: 'hsl(var(--primary))',
  },
  inStock: {
    label: 'In Stock',
    color: 'hsl(var(--success))',
  },
  lowStock: {
    label: 'Low Stock',
    color: 'hsl(var(--accent))',
  },
  outOfStock: {
    label: 'Out of Stock',
    color: 'hsl(var(--destructive))',
  },
};

const STOCK_COLORS = [
  'hsl(142, 71%, 45%)',  // success - in stock
  'hsl(32, 95%, 52%)',   // accent - low stock
  'hsl(0, 84%, 60%)',    // destructive - out of stock
];

export const SalesOverview = () => {
  const { data: products = [] } = useSellerProducts();

  // Calculate stock levels from actual products
  const stockData = (() => {
    const inStock = products.filter(p => p.stock > 10).length;
    const lowStock = products.filter(p => p.stock > 0 && p.stock <= 10).length;
    const outOfStock = products.filter(p => p.stock === 0).length;
    
    // If no products, show demo data
    if (products.length === 0) {
      return [
        { name: 'In Stock', value: 15, fill: STOCK_COLORS[0] },
        { name: 'Low Stock', value: 5, fill: STOCK_COLORS[1] },
        { name: 'Out of Stock', value: 2, fill: STOCK_COLORS[2] },
      ];
    }

    return [
      { name: 'In Stock', value: inStock, fill: STOCK_COLORS[0] },
      { name: 'Low Stock', value: lowStock, fill: STOCK_COLORS[1] },
      { name: 'Out of Stock', value: outOfStock, fill: STOCK_COLORS[2] },
    ].filter(item => item.value > 0);
  })();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Monthly Sales Bar Chart */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="font-display text-xl">Monthly Sales</CardTitle>
          <CardDescription>Revenue overview for the last 6 months</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <BarChart data={monthlySalesData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <XAxis 
                dataKey="month" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                tickFormatter={(value) => `$${value / 1000}k`}
              />
              <ChartTooltip 
                content={<ChartTooltipContent />}
                cursor={{ fill: 'hsl(var(--muted) / 0.3)' }}
              />
              <Bar 
                dataKey="sales" 
                fill="hsl(var(--primary))"
                radius={[6, 6, 0, 0]}
                maxBarSize={50}
              />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Stock Levels Pie Chart */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="font-display text-xl">Stock Levels</CardTitle>
          <CardDescription>Inventory status across all products</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <PieChart>
              <Pie
                data={stockData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={4}
                dataKey="value"
                nameKey="name"
                label={({ name, value }) => `${name}: ${value}`}
                labelLine={false}
              >
                {stockData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend 
                verticalAlign="bottom"
                formatter={(value) => <span className="text-foreground text-sm">{value}</span>}
              />
            </PieChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
};

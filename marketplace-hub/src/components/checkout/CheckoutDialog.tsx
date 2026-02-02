import { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { useCreateOrder, OrderItem } from '@/hooks/useOrders';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { ShoppingCart, CreditCard, Loader2, CheckCircle, Download, X, Plus, Minus } from 'lucide-react';
import { generateInvoicePDF } from '@/lib/invoice';
import { useNavigate } from 'react-router-dom';

type CheckoutState = 'cart' | 'payment' | 'success';

export const CheckoutDialog = () => {
  const [open, setOpen] = useState(false);
  const [checkoutState, setCheckoutState] = useState<CheckoutState>('cart');
  const [completedOrder, setCompletedOrder] = useState<any>(null);
  
  const { items, removeItem, updateQuantity, clearCart, totalAmount, itemCount } = useCart();
  const createOrder = useCreateOrder();
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Please sign in',
        description: 'You need to be logged in to complete your purchase.'
      });
      setOpen(false);
      navigate('/auth');
      return;
    }

    setCheckoutState('payment');
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    try {
      const orderItems: OrderItem[] = items.map(item => ({
        product_id: item.id,
        product_name: item.name,
        quantity: item.quantity,
        unit_price: item.price
      }));

      const order = await createOrder.mutateAsync(orderItems);
      setCompletedOrder({ ...order, items: orderItems });
      setCheckoutState('success');
      clearCart();
      
      toast({
        title: 'Order placed successfully!',
        description: 'Your order has been confirmed.'
      });
    } catch (error: any) {
      setCheckoutState('cart');
      toast({
        variant: 'destructive',
        title: 'Order failed',
        description: error.message
      });
    }
  };

  const handleDownloadInvoice = () => {
    if (completedOrder) {
      generateInvoicePDF(completedOrder);
    }
  };

  const handleClose = () => {
    setOpen(false);
    // Reset state after dialog closes
    setTimeout(() => {
      if (checkoutState === 'success') {
        setCheckoutState('cart');
        setCompletedOrder(null);
      }
    }, 300);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="relative">
          <ShoppingCart className="h-4 w-4" />
          {itemCount > 0 && (
            <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-medium">
              {itemCount}
            </span>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        {checkoutState === 'cart' && (
          <>
            <DialogHeader>
              <DialogTitle className="font-display">Your Cart</DialogTitle>
              <DialogDescription>
                {items.length === 0 ? 'Your cart is empty' : `${itemCount} item(s) in your cart`}
              </DialogDescription>
            </DialogHeader>
            
            {items.length === 0 ? (
              <div className="py-8 text-center text-muted-foreground">
                <ShoppingCart className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No items in your cart yet.</p>
                <p className="text-sm">Browse products and add them to your cart!</p>
              </div>
            ) : (
              <>
                <div className="space-y-4 max-h-64 overflow-y-auto py-4">
                  {items.map(item => (
                    <div key={item.id} className="flex items-center gap-4 p-3 rounded-lg bg-secondary/50">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-md object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate">{item.name}</h4>
                        <p className="text-xs text-muted-foreground">{item.seller}</p>
                        <p className="font-semibold text-primary">${item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive"
                        onClick={() => removeItem(item.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
                
                <div className="border-t pt-4 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Total</span>
                    <span className="font-display text-2xl font-bold text-primary">
                      ${totalAmount.toFixed(2)}
                    </span>
                  </div>
                  
                  <Button 
                    className="w-full" 
                    variant="accent"
                    onClick={handleCheckout}
                  >
                    <CreditCard className="h-4 w-4 mr-2" />
                    Proceed to Checkout
                  </Button>
                </div>
              </>
            )}
          </>
        )}

        {checkoutState === 'payment' && (
          <div className="py-12 text-center">
            <Loader2 className="h-16 w-16 mx-auto mb-6 animate-spin text-primary" />
            <DialogHeader>
              <DialogTitle className="font-display">Processing Payment</DialogTitle>
              <DialogDescription>
                Please wait while we process your payment...
              </DialogDescription>
            </DialogHeader>
          </div>
        )}

        {checkoutState === 'success' && (
          <div className="py-8 text-center space-y-6">
            <div className="mx-auto w-20 h-20 rounded-full bg-success/10 flex items-center justify-center">
              <CheckCircle className="h-10 w-10 text-success" />
            </div>
            <DialogHeader>
              <DialogTitle className="font-display text-2xl">Order Confirmed!</DialogTitle>
              <DialogDescription className="text-base">
                Thank you for your purchase. Your order #{completedOrder?.id?.slice(0, 8)} has been placed successfully.
              </DialogDescription>
            </DialogHeader>
            
            <div className="bg-secondary/50 rounded-lg p-4 text-left">
              <h4 className="font-medium mb-2">Order Summary</h4>
              <div className="space-y-1 text-sm text-muted-foreground">
                {completedOrder?.items?.map((item: OrderItem, index: number) => (
                  <div key={index} className="flex justify-between">
                    <span>{item.product_name} × {item.quantity}</span>
                    <span>${(item.unit_price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div className="border-t pt-2 mt-2 flex justify-between font-medium text-foreground">
                  <span>Total</span>
                  <span>${completedOrder?.total_amount?.toFixed(2)}</span>
                </div>
              </div>
            </div>
            
            <Button 
              onClick={handleDownloadInvoice}
              variant="seller"
              className="w-full"
            >
              <Download className="h-4 w-4 mr-2" />
              Download Invoice
            </Button>
            
            <Button 
              variant="outline" 
              onClick={handleClose}
              className="w-full"
            >
              Continue Shopping
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

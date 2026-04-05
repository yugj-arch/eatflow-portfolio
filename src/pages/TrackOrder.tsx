import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CheckCircle2, Clock, Package, Truck } from 'lucide-react';
import { motion } from 'framer-motion';

interface OrderStatus {
  confirmed: boolean;
  preparing: boolean;
  outForDelivery: boolean;
  delivered: boolean;
}

const TrackOrder = () => {
  const navigate = useNavigate();
  const [order, setOrder] = useState<any>(null);
  const [status, setStatus] = useState<OrderStatus>({
    confirmed: true,
    preparing: false,
    outForDelivery: false,
    delivered: false,
  });

  useEffect(() => {
    const savedOrder = localStorage.getItem('currentOrder');
    if (savedOrder) {
      setOrder(JSON.parse(savedOrder));
    }

    // Simulate order status updates
    const timer1 = setTimeout(() => {
      setStatus((prev) => ({ ...prev, preparing: true }));
    }, 3000);

    const timer2 = setTimeout(() => {
      setStatus((prev) => ({ ...prev, outForDelivery: true }));
    }, 6000);

    const timer3 = setTimeout(() => {
      setStatus((prev) => ({ ...prev, delivered: true }));
    }, 9000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  if (!order) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-bold mb-4">No active orders</h2>
          <Button onClick={() => navigate('/')}>Browse Restaurants</Button>
        </div>
      </div>
    );
  }

  const steps = [
    {
      key: 'confirmed',
      icon: CheckCircle2,
      title: 'Order Confirmed',
      description: 'Your order has been placed',
    },
    {
      key: 'preparing',
      icon: Package,
      title: 'Preparing',
      description: 'Restaurant is preparing your food',
    },
    {
      key: 'outForDelivery',
      icon: Truck,
      title: 'Out for Delivery',
      description: 'Your order is on the way',
    },
    {
      key: 'delivered',
      icon: Clock,
      title: 'Delivered',
      description: 'Enjoy your meal!',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="text-3xl font-bold mb-2">Track Your Order</h1>
            <p className="text-muted-foreground mb-8">Order ID: #{order.id}</p>

            {/* Order Status Timeline */}
            <Card className="p-8 mb-8 shadow-card">
              <div className="space-y-8">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = status[step.key as keyof OrderStatus];
                  const isLast = index === steps.length - 1;

                  return (
                    <div key={step.key} className="relative">
                      <div className="flex items-start gap-4">
                        <motion.div
                          initial={{ scale: 0.8, opacity: 0.5 }}
                          animate={{
                            scale: isActive ? 1 : 0.8,
                            opacity: isActive ? 1 : 0.5,
                          }}
                          transition={{ duration: 0.3 }}
                          className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            isActive
                              ? 'bg-accent text-accent-foreground'
                              : 'bg-muted text-muted-foreground'
                          }`}
                        >
                          <Icon className="w-6 h-6" />
                        </motion.div>

                        <div className="flex-1">
                          <h3
                            className={`font-semibold mb-1 ${
                              isActive ? 'text-foreground' : 'text-muted-foreground'
                            }`}
                          >
                            {step.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {step.description}
                          </p>
                        </div>

                        {isActive && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.3 }}
                          >
                            <CheckCircle2 className="w-6 h-6 text-accent" />
                          </motion.div>
                        )}
                      </div>

                      {!isLast && (
                        <div className="ml-6 mt-2 mb-2">
                          <div
                            className={`w-0.5 h-8 ${
                              isActive ? 'bg-accent' : 'bg-border'
                            }`}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* Delivery Details */}
            <Card className="p-6 mb-8 shadow-card">
              <h2 className="text-xl font-bold mb-4">Delivery Details</h2>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Name</span>
                  <span className="font-medium">{order.deliveryDetails.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Phone</span>
                  <span className="font-medium">{order.deliveryDetails.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Address</span>
                  <span className="font-medium text-right max-w-xs">
                    {order.deliveryDetails.address}
                  </span>
                </div>
              </div>
            </Card>

            {/* Order Items */}
            <Card className="p-6 shadow-card">
              <h2 className="text-xl font-bold mb-4">Order Items</h2>
              <div className="space-y-4">
                {order.items.map((item: any) => (
                  <div key={item.id} className="flex justify-between">
                    <div>
                      <div className="font-medium">{item.name}</div>
                      <div className="text-sm text-muted-foreground">
                        Qty: {item.quantity}
                      </div>
                    </div>
                    <div className="font-medium">₹{item.price * item.quantity}</div>
                  </div>
                ))}
              </div>

              <div className="border-t mt-4 pt-4">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-lg">Total Paid</span>
                  <span className="font-bold text-xl text-primary">
                    ₹{order.total.toFixed(2)}
                  </span>
                </div>
              </div>
            </Card>

            <div className="mt-8 text-center">
              <Button onClick={() => navigate('/')} variant="outline">
                Order More Food
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;

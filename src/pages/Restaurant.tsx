import { useParams, useNavigate } from 'react-router-dom';
import { restaurants } from '@/data/restaurants';
import Navbar from '@/components/Navbar';
import FoodCard from '@/components/FoodCard';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { ArrowLeft, Star, Clock, MapPin } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

const Restaurant = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const restaurant = restaurants.find((r) => r.id === id);

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Restaurant not found</h1>
          <Button onClick={() => navigate('/')}>Go Back Home</Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = (item: any) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
    });
    toast.success('Added to cart!', {
      description: `${item.name} has been added to your cart.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          className="mb-6"
          onClick={() => navigate('/')}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Restaurants
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Restaurant Header */}
          <div className="bg-card rounded-lg shadow-card overflow-hidden mb-8">
            <div className="h-64 relative">
              <img
                src={restaurant.image}
                alt={restaurant.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-background">
                <h1 className="text-4xl font-bold mb-2">{restaurant.name}</h1>
                <p className="text-lg opacity-90">{restaurant.description}</p>
              </div>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-accent text-accent-foreground rounded-full flex items-center justify-center">
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <div className="font-semibold">{restaurant.rating}</div>
                  <div className="text-sm text-muted-foreground">Rating</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold">{restaurant.deliveryTime}</div>
                  <div className="text-sm text-muted-foreground">Delivery</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-secondary/10 text-secondary rounded-full flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold">{restaurant.location}</div>
                  <div className="text-sm text-muted-foreground">Location</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div>
                  <div className="font-semibold">₹{restaurant.priceForTwo}</div>
                  <div className="text-sm text-muted-foreground">For Two</div>
                </div>
              </div>
            </div>
          </div>

          {/* Menu */}
          <div>
            <h2 className="text-3xl font-bold mb-6">Menu</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {restaurant.menu.map((item) => (
                <FoodCard
                  key={item.id}
                  item={item}
                  restaurantId={restaurant.id}
                  restaurantName={restaurant.name}
                  onAddToCart={() => handleAddToCart(item)}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Restaurant;

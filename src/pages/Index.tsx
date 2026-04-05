import { Search, TrendingUp } from 'lucide-react';
import { restaurants, getTrendingDishes } from '@/data/restaurants';
import RestaurantCard from '@/components/RestaurantCard';
import FoodCard from '@/components/FoodCard';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { motion } from 'framer-motion';
import heroImage from '@/assets/hero-food.jpg';
import { toast } from 'sonner';
import { useState } from 'react';

const Index = () => {
  const { addToCart } = useCart();
  const trendingDishes = getTrendingDishes();
  const [searchQuery, setSearchQuery] = useState('');

  const handleAddToCart = (item: any, restaurantId: string, restaurantName: string) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      restaurantId,
      restaurantName,
    });
    toast.success('Added to cart!', {
      description: `${item.name} has been added to your cart.`,
    });
  };

  const filteredRestaurants = restaurants.filter(
    (restaurant) =>
      restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      restaurant.cuisine.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Delicious Food"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 text-center px-4"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-xl tracking-tight">
            Craving Something <span className="bg-gradient-primary bg-clip-text text-transparent">Delicious?</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-10 font-light drop-shadow-md">
            Discover and order from the best restaurants near you
          </p>
          
          <div className="max-w-2xl mx-auto flex gap-3 p-2 bg-background/30 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl">
            <div className="flex-1 relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-white/50 group-focus-within:text-primary transition-colors" />
              <input
                type="text"
                placeholder="Search for restaurants or cuisines..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-14 pr-4 py-4 bg-transparent text-white rounded-xl text-lg focus:outline-none placeholder:text-white/50"
              />
            </div>
            <Button size="lg" className="px-8 h-auto text-lg rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-shadow">
              Search
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Trending Dishes */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-8">
            <TrendingUp className="w-6 h-6 text-primary" />
            <h2 className="text-3xl font-bold">Trending Near You</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {trendingDishes.slice(0, 4).map((item) => {
              const restaurant = restaurants.find((r) =>
                r.menu.some((m) => m.id === item.id)
              );
              return (
                <FoodCard
                  key={item.id}
                  item={item}
                  restaurantId={restaurant?.id || ''}
                  restaurantName={restaurant?.name || ''}
                  onAddToCart={() =>
                    handleAddToCart(item, restaurant?.id || '', restaurant?.name || '')
                  }
                />
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* Popular Restaurants */}
      <section className="container mx-auto px-4 pb-16">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-8">Popular Restaurants</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredRestaurants.map((restaurant, index) => (
              <motion.div
                key={restaurant.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <RestaurantCard restaurant={restaurant} />
              </motion.div>
            ))}
          </div>

          {filteredRestaurants.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">
                No restaurants found. Try a different search term.
              </p>
            </div>
          )}
        </motion.div>
      </section>
    </div>
  );
};

export default Index;

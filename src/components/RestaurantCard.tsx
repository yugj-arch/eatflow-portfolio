import { Star, Clock } from 'lucide-react';
import { Restaurant } from '@/data/restaurants';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

const RestaurantCard = ({ restaurant }: RestaurantCardProps) => {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.2 }}
    >
      <Card
        className="overflow-hidden cursor-pointer glass-card hover:shadow-hover hover:border-primary/50 transition-all duration-500 group"
        onClick={() => navigate(`/restaurant/${restaurant.id}`)}
      >
        <div className="relative h-48 overflow-hidden">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
          />
          {!restaurant.isOpen && (
            <div className="absolute inset-0 bg-foreground/60 flex items-center justify-center">
              <span className="text-background font-semibold">Currently Closed</span>
            </div>
          )}
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-lg line-clamp-1">{restaurant.name}</h3>
            <div className="flex items-center gap-1 bg-accent text-accent-foreground px-2 py-1 rounded">
              <Star className="w-3 h-3 fill-current" />
              <span className="text-sm font-medium">{restaurant.rating}</span>
            </div>
          </div>

          <p className="text-sm text-muted-foreground mb-3 line-clamp-1">
            {restaurant.description}
          </p>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-1 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{restaurant.deliveryTime}</span>
            </div>
            <span className="text-muted-foreground">₹{restaurant.priceForTwo} for two</span>
          </div>

          <div className="flex gap-2 mt-3 flex-wrap">
            {restaurant.cuisine.slice(0, 3).map((cuisine) => (
              <Badge key={cuisine} variant="secondary" className="text-xs">
                {cuisine}
              </Badge>
            ))}
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default RestaurantCard;

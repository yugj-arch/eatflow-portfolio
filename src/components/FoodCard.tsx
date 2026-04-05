import { Star, Plus } from 'lucide-react';
import { MenuItem } from '@/data/restaurants';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';

interface FoodCardProps {
  item: MenuItem;
  restaurantId: string;
  restaurantName: string;
  onAddToCart: () => void;
}

const FoodCard = ({ item, onAddToCart }: FoodCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden glass-card hover:shadow-hover hover:border-primary/50 transition-all duration-500 group">
        <div className="flex gap-4 p-4">
          <div className="flex-1">
            <div className="flex items-start gap-2 mb-2">
              {item.isVeg ? (
                <div className="w-4 h-4 border-2 border-accent flex items-center justify-center mt-1">
                  <div className="w-2 h-2 bg-accent rounded-full shadow-[0_0_8px_rgba(22,163,74,0.6)]" />
                </div>
              ) : (
                <div className="w-4 h-4 border-2 border-destructive flex items-center justify-center mt-1">
                  <div className="w-2 h-2 bg-destructive rounded-full shadow-[0_0_8px_rgba(220,38,38,0.6)]" />
                </div>
              )}
              <div className="flex-1">
                <h3 className="font-semibold text-base">{item.name}</h3>
              </div>
            </div>

            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
              {item.description}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="font-semibold text-lg text-primary">₹{item.price}</span>
                <div className="flex items-center gap-1 bg-accent/10 px-2 py-0.5 rounded-md">
                  <Star className="w-3 h-3 fill-accent text-accent" />
                  <span className="text-sm font-medium text-accent-foreground">{item.rating}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative flex flex-col items-center">
            <img
              src={item.image}
              alt={item.name}
              className="w-28 h-28 object-cover rounded-lg group-hover:scale-105 transition-transform duration-500"
            />
            <Button
              size="sm"
              className="absolute -bottom-2 bg-primary hover:bg-primary-glow shadow-[0_0_15px_hsl(14_100%_57%/0.3)] hover:shadow-[0_0_25px_hsl(14_100%_57%/0.6)] transition-all font-semibold px-6"
              onClick={onAddToCart}
            >
              <Plus className="w-4 h-4 mr-1" />
              Add
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default FoodCard;

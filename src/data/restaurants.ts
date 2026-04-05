export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isVeg: boolean;
  rating: number;
}

export interface Restaurant {
  id: string;
  name: string;
  description: string;
  cuisine: string[];
  rating: number;
  deliveryTime: string;
  priceForTwo: number;
  image: string;
  isOpen: boolean;
  location: string;
  menu: MenuItem[];
}

export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Pizza Paradise",
    description: "Authentic Italian pizzas with fresh ingredients",
    cuisine: ["Italian", "Pizza", "Fast Food"],
    rating: 4.5,
    deliveryTime: "25-30 min",
    priceForTwo: 600,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80",
    isOpen: true,
    location: "Downtown",
    menu: [
      {
        id: "1-1",
        name: "Margherita Pizza",
        description: "Classic tomato, mozzarella, and fresh basil",
        price: 299,
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80",
        category: "Pizza",
        isVeg: true,
        rating: 4.6
      },
      {
        id: "1-2",
        name: "Pepperoni Feast",
        description: "Loaded with pepperoni and extra cheese",
        price: 399,
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&q=80",
        category: "Pizza",
        isVeg: false,
        rating: 4.7
      },
      {
        id: "1-3",
        name: "Veggie Supreme",
        description: "Bell peppers, onions, olives, and mushrooms",
        price: 349,
        image: "https://images.unsplash.com/photo-1511689660979-10d2b1aada49?w=400&q=80",
        category: "Pizza",
        isVeg: true,
        rating: 4.4
      }
    ]
  },
  {
    id: "2",
    name: "Burger Hub",
    description: "Juicy burgers and crispy fries",
    cuisine: ["American", "Burgers", "Fast Food"],
    rating: 4.3,
    deliveryTime: "20-25 min",
    priceForTwo: 500,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
    isOpen: true,
    location: "Central Square",
    menu: [
      {
        id: "2-1",
        name: "Classic Beef Burger",
        description: "Juicy beef patty with lettuce, tomato, and special sauce",
        price: 249,
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=80",
        category: "Burgers",
        isVeg: false,
        rating: 4.5
      },
      {
        id: "2-2",
        name: "Chicken Deluxe",
        description: "Crispy chicken with mayo and cheese",
        price: 229,
        image: "https://images.unsplash.com/photo-1562547728-2e789a0e0c7a?w=400&q=80",
        category: "Burgers",
        isVeg: false,
        rating: 4.3
      },
      {
        id: "2-3",
        name: "Veggie Burger",
        description: "Plant-based patty with fresh veggies",
        price: 199,
        image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&q=80",
        category: "Burgers",
        isVeg: true,
        rating: 4.2
      }
    ]
  },
  {
    id: "3",
    name: "Sushi Master",
    description: "Fresh sushi and Japanese delicacies",
    cuisine: ["Japanese", "Sushi", "Asian"],
    rating: 4.7,
    deliveryTime: "35-40 min",
    priceForTwo: 1200,
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&q=80",
    isOpen: true,
    location: "Westside",
    menu: [
      {
        id: "3-1",
        name: "California Roll",
        description: "Crab, avocado, and cucumber roll",
        price: 399,
        image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&q=80",
        category: "Sushi",
        isVeg: false,
        rating: 4.8
      },
      {
        id: "3-2",
        name: "Salmon Nigiri",
        description: "Fresh salmon over seasoned rice",
        price: 499,
        image: "https://images.unsplash.com/photo-1564489563601-c53cfc451e93?w=400&q=80",
        category: "Sushi",
        isVeg: false,
        rating: 4.9
      },
      {
        id: "3-3",
        name: "Veggie Dragon Roll",
        description: "Avocado, cucumber, and carrot roll",
        price: 349,
        image: "https://images.unsplash.com/photo-1617196034183-421b4917c92d?w=400&q=80",
        category: "Sushi",
        isVeg: true,
        rating: 4.6
      }
    ]
  },
  {
    id: "4",
    name: "Spice Route",
    description: "Authentic Indian flavors and curries",
    cuisine: ["Indian", "Curry", "Spicy"],
    rating: 4.6,
    deliveryTime: "30-35 min",
    priceForTwo: 700,
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80",
    isOpen: true,
    location: "North End",
    menu: [
      {
        id: "4-1",
        name: "Butter Chicken",
        description: "Creamy tomato-based chicken curry",
        price: 349,
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80",
        category: "Main Course",
        isVeg: false,
        rating: 4.7
      },
      {
        id: "4-2",
        name: "Paneer Tikka Masala",
        description: "Grilled cottage cheese in spicy gravy",
        price: 299,
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80",
        category: "Main Course",
        isVeg: true,
        rating: 4.5
      },
      {
        id: "4-3",
        name: "Biryani",
        description: "Fragrant rice with aromatic spices",
        price: 329,
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80",
        category: "Rice",
        isVeg: false,
        rating: 4.8
      }
    ]
  }
];

export const getTrendingDishes = (): MenuItem[] => {
  return restaurants.flatMap(r => 
    r.menu.map(item => ({ ...item }))
  ).sort((a, b) => b.rating - a.rating).slice(0, 6);
};

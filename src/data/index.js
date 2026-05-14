export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Menu', href: '#menu' },
  { name: 'Services', href: '#services' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Reservation', href: '#reservation' },
  { name: 'Contact', href: '#contact' },
];

export const STATS = [
  { label: 'Years of Experience', value: '15+' },
  { label: 'Happy Customers', value: '50K+' },
  { label: 'Dishes Served', value: '100K+' },
  { label: 'Expert Chefs', value: '12' },
];

export const MENU_CATEGORIES = [
  'Starters', 'Main Course', 'Biryani', 'Pizza', 'Burgers', 'Desserts', 'Beverages'
];

export const MENU_ITEMS = [
  // Starters
  {
    id: 1,
    name: 'Truffle Mushroom Arancini',
    category: 'Starters',
    price: '$14.99',
    description: 'Crispy risotto balls stuffed with truffle-infused mushrooms and mozzarella.',
    image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 8,
    name: 'Spicy Dynamite Shrimp',
    category: 'Starters',
    price: '$16.50',
    description: 'Tempura-fried shrimp tossed in a zesty sriracha aioli and topped with scallions.',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 9,
    name: 'Burrata with Heirloom Tomatoes',
    category: 'Starters',
    price: '$15.00',
    description: 'Creamy burrata cheese served with balsamic glaze and fresh basil.',
    image: 'https://images.unsplash.com/photo-1592417817098-8fd3d9ebc4a5?auto=format&fit=crop&q=80&w=600'
  },

  // Main Course
  {
    id: 2,
    name: 'Grilled Salmon with Asparagus',
    category: 'Main Course',
    price: '$28.50',
    description: 'Fresh Atlantic salmon grilled to perfection, served with lemon butter sauce.',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 10,
    name: 'Beef Tenderloin with Red Wine Jus',
    category: 'Main Course',
    price: '$34.00',
    description: 'Prime beef tenderloin served with roasted garlic mash and a rich reduction.',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 11,
    name: 'Thai Green Curry with Tofu',
    category: 'Main Course',
    price: '$22.00',
    description: 'Authentic Thai curry with coconut milk, lemongrass, and seasonal vegetables.',
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&q=80&w=600'
  },

  // Biryani
  {
    id: 3,
    name: 'Royal Hyderabadi Biryani',
    category: 'Biryani',
    price: '$19.99',
    description: 'Long-grain basmati rice cooked with tender lamb and aromatic spices.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b17af4a4f9?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 12,
    name: 'Lucknowi Dum Pukht Biryani',
    category: 'Biryani',
    price: '$21.00',
    description: 'Slow-cooked chicken biryani with saffron, mace, and rose water notes.',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=600'
  },

  // Pizza
  {
    id: 4,
    name: 'Artisan Margherita Pizza',
    category: 'Pizza',
    price: '$16.00',
    description: 'Hand-stretched dough, San Marzano tomatoes, fresh buffalo mozzarella, and basil.',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbad80ad50?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 13,
    name: 'Truffle & Wild Mushroom Pizza',
    category: 'Pizza',
    price: '$22.00',
    description: 'White base with fontina, shiitake, oyster mushrooms, and truffle oil.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600'
  },

  // Burgers
  {
    id: 5,
    name: 'The Royal Spice Burger',
    category: 'Burgers',
    price: '$18.00',
    description: 'Wagyu beef patty, aged cheddar, caramelized onions, and truffle aioli.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 14,
    name: 'Crunchy Zinger Burger',
    category: 'Burgers',
    price: '$14.00',
    description: 'Double fried chicken breast, spicy mayo, and crisp lettuce on a brioche bun.',
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&q=80&w=600'
  },

  // Desserts
  {
    id: 6,
    name: 'Chocolate Lava Fondant',
    category: 'Desserts',
    price: '$12.00',
    description: 'Warm chocolate cake with a molten center, served with vanilla bean gelato.',
    image: 'https://images.unsplash.com/photo-1624353335566-3d7135731671?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 15,
    name: 'New York Cheesecake',
    category: 'Desserts',
    price: '$10.00',
    description: 'Classic creamy cheesecake with a graham cracker crust and berry compote.',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=600'
  },

  // Beverages
  {
    id: 7,
    name: 'Classic Mojito',
    category: 'Beverages',
    price: '$9.00',
    description: 'Fresh mint, lime juice, white rum, and a splash of soda water.',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 16,
    name: 'Iced Caramel Macchiato',
    category: 'Beverages',
    price: '$7.50',
    description: 'Rich espresso, milk, and sweet caramel drizzle over ice.',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 17,
    name: 'Passion Fruit Sangria',
    category: 'Beverages',
    price: '$11.00',
    description: 'Fruity and refreshing with white wine, passion fruit pulp, and citrus.',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=600'
  }
];

export const SPECIAL_OFFERS = [
  {
    id: 1,
    title: 'Weekend Special',
    description: 'Get 20% off on all main courses every Saturday and Sunday.',
    discount: '20% OFF',
    code: 'WEEKEND20',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 2,
    title: 'Family Combo',
    description: 'Perfect for 4 people: 2 Starters, 4 Main Courses, and 1 Dessert.',
    discount: 'SAVE $30',
    code: 'FAMILYLOVE',
    image: 'https://images.unsplash.com/photo-1547573854-74d2a71d0826?auto=format&fit=crop&q=80&w=600'
  }
];

export const SERVICES = [
  {
    id: 1,
    title: 'Dine-In',
    description: 'Experience our elegant ambiance and world-class service.',
    icon: 'Utensils'
  },
  {
    id: 2,
    title: 'Online Ordering',
    description: 'Order your favorite dishes from the comfort of your home.',
    icon: 'ShoppingBag'
  },
  {
    id: 3,
    title: 'Home Delivery',
    description: 'Fast and reliable delivery right to your doorstep.',
    icon: 'Truck'
  },
  {
    id: 4,
    title: 'Catering Services',
    description: 'Professional catering for your special events and parties.',
    icon: 'Users'
  },
  {
    id: 5,
    title: 'Private Events',
    description: 'Exclusive space for your private celebrations and meetings.',
    icon: 'Calendar'
  },
  {
    id: 6,
    title: 'Birthday Parties',
    description: 'Make your birthdays special with our customized packages.',
    icon: 'Gift'
  }
];

export const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=800',
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'John Doe',
    role: 'Food Blogger',
    image: 'https://i.pravatar.cc/150?u=1',
    rating: 5,
    text: 'The ambiance is unmatched, and the food is simply divine. The Truffle Mushroom Arancini is a must-try!'
  },
  {
    id: 2,
    name: 'Sarah Smith',
    role: 'Local Resident',
    image: 'https://i.pravatar.cc/150?u=2',
    rating: 5,
    text: 'Best dining experience in the city. The service is professional and the flavors are authentic.'
  },
  {
    id: 3,
    name: 'Michael Brown',
    role: 'Business Traveler',
    image: 'https://i.pravatar.cc/150?u=3',
    rating: 4,
    text: 'Great place for business meetings. The quiet atmosphere and excellent coffee made my day.'
  }
];

export const REASONS = [
  { title: 'Fresh Ingredients', description: 'We source our ingredients daily from local organic farms.', icon: 'Leaf' },
  { title: 'Expert Chefs', description: 'Our chefs have years of experience in international cuisines.', icon: 'UserCheck' },
  { title: 'Hygienic Kitchen', description: 'We maintain the highest standards of cleanliness and hygiene.', icon: 'ShieldCheck' },
  { title: 'Fast Delivery', description: 'Get your food delivered hot and fresh in under 30 minutes.', icon: 'Zap' },
  { title: 'Luxury Dining', description: 'Enjoy a premium dining experience with our elegant decor.', icon: 'Crown' },
  { title: 'Affordable Prices', description: 'Five-star quality food at prices that won\'t break the bank.', icon: 'DollarSign' },
];

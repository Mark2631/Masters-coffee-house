export type MenuCategory = "Coffee" | "Bakery" | "Cakes" | "Kitchen" | "Drinks";

export type Product = {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  image: string;
  imageAlt: string;
  badge?: string;
  featured?: boolean;
  dietary?: string[];
};

export type Branch = {
  id: string;
  slug: string;
  name: string;
  city: string;
  address: string;
  landmark?: string;
  phone: string;
  email: string;
  status: "open" | "coming-soon";
  mapsUrl: string;
  hoursNote: string;
  services: string[];
};

export const business = {
  formalName: "Master's Coffee House & Bakery",
  shortName: "Master's",
  tagline: "Where every bite and sip is a masterpiece.",
  phone: "+254 745 706 087",
  whatsappNumber: "254745706087",
  email: "masterscafemeru@gmail.com",
  instagram: "https://www.instagram.com/masterscafe.meru/",
  facebook: "https://www.facebook.com/people/Masters-Cafe-Meru/61564129328536/",
  tripadvisor: "https://www.tripadvisor.com/Restaurant_Review-g2183213-d31171956-Reviews-Masters_Cafe_Bakery_Meru-Meru_Town_Eastern_Province.html",
  websiteDemo: true
};

export const branches: Branch[] = [
  {
    id: "branch-meru",
    slug: "meru",
    name: "Master's Coffee House & Bakery — Meru",
    city: "Meru Town, Kenya",
    address: "Njuri Ncheke Street, Meru Town, Meru County, Kenya",
    landmark: "Near Mohammed Moti Shop (owner confirmation required)",
    phone: "+254 745 706 087",
    email: business.email,
    status: "open",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Master%27s+Coffee+House+%26+Bakery%2C+Njuri+Ncheke+Street%2C+Meru%2C+Kenya",
    hoursNote: "Please call or WhatsApp to confirm today's opening hours. Public listings currently disagree.",
    services: ["Dine in", "Takeaway", "Delivery", "Cake enquiries", "Private dining enquiries"]
  }
];

export const activeBranch = branches[0];

export const categories: Array<{ name: MenuCategory | "All"; description: string }> = [
  { name: "All", description: "Explore the Master's menu" },
  { name: "Coffee", description: "Espresso, classics and signatures" },
  { name: "Bakery", description: "Pastries and everyday bakes" },
  { name: "Cakes", description: "Slices and celebration cakes" },
  { name: "Kitchen", description: "Meals, pizza and more" },
  { name: "Drinks", description: "Cold drinks and Kenyan favourites" }
];

const photos = {
  branch: "https://image-worker.mindtrip.ai/image-resize/format%3Dwebp%2Cw%3D720/https%3A/images.mindtrip.ai/restaurants/27ae/890e/7d5c/19e8/4260/d617/b377/2bb6",
  coffee: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1100&q=82",
  espresso: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=900&q=82",
  croissant: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=82",
  bread: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=82",
  cake: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=82",
  pastry: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=900&q=82",
  pizza: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=82",
  burger: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=82",
  biryani: "https://images.unsplash.com/photo-1563379091339-03246963d51a?auto=format&fit=crop&w=900&q=82",
  smoothie: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=900&q=82",
  waffles: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=900&q=82"
};

export const products: Product[] = [
  { id: "hazelnut-coffee", name: "Hazelnut Coffee", category: "Coffee", description: "A smooth, nutty coffee-house favourite mentioned by Master's guests.", price: 420, image: photos.coffee, imageAlt: "A freshly prepared coffee in a ceramic cup", badge: "Guest favourite", featured: true },
  { id: "cappuccino", name: "Cappuccino", category: "Coffee", description: "Espresso and steamed milk finished with a soft layer of foam.", price: 380, image: photos.espresso, imageAlt: "Espresso-based coffee served in a cup", featured: true },
  { id: "cafe-latte", name: "Café Latte", category: "Coffee", description: "A mellow espresso and milk classic for a slower moment.", price: 400, image: photos.coffee, imageAlt: "Coffee and milk served in a ceramic cup" },
  { id: "dawa", name: "Dawa", category: "Drinks", description: "A warm Kenyan-style ginger, lemon and honey drink mentioned by guests.", price: 280, image: photos.smoothie, imageAlt: "A fresh citrus drink" },
  { id: "pina-colada", name: "Pina Colada Smoothie", category: "Drinks", description: "A tropical cold drink mentioned in public customer feedback.", price: 480, image: photos.smoothie, imageAlt: "A chilled fruit smoothie" },
  { id: "butter-croissant", name: "Butter Croissant", category: "Bakery", description: "A golden, flaky bakery classic. Ask the team about today's batch.", price: 250, image: photos.croissant, imageAlt: "Golden croissants arranged on a bakery tray", badge: "Bakery pick", featured: true },
  { id: "pain-chocolat", name: "Pain au Chocolat", category: "Bakery", description: "A buttery pastry with a rich chocolate centre.", price: 300, image: photos.pastry, imageAlt: "Fresh bakery pastries" },
  { id: "fresh-bread", name: "Fresh Bakery Bread", category: "Bakery", description: "Ask about the available loaves and sizes at the Meru counter.", price: 180, image: photos.bread, imageAlt: "Freshly baked artisan bread" },
  { id: "black-forest-slice", name: "Black Forest Cake Slice", category: "Cakes", description: "A bakery classic that appears in guest mentions and seasonal cake conversations.", price: 380, image: photos.cake, imageAlt: "Chocolate celebration cake with cream", badge: "Guest mentioned", featured: true },
  { id: "celebration-cake", name: "Celebration Cake Enquiry", category: "Cakes", description: "Start a custom cake enquiry for birthdays, graduations and celebrations.", price: 2500, image: photos.cake, imageAlt: "A decorated celebration cake", badge: "Made to order" },
  { id: "bbq-pizza", name: "BBQ Pizza", category: "Kitchen", description: "A popular family choice in customer feedback. Confirm today's sizes and toppings.", price: 1150, image: photos.pizza, imageAlt: "Freshly baked pizza with toppings", badge: "Guest favourite", featured: true },
  { id: "juicy-burger", name: "Master's Burger", category: "Kitchen", description: "A hearty burger inspired by the café's burger offering.", price: 680, image: photos.burger, imageAlt: "A burger with lettuce and tomato" , featured: true },
  { id: "chicken-biryani", name: "Chicken Biryani", category: "Kitchen", description: "A generous rice dish mentioned in public customer reviews.", price: 850, image: photos.biryani, imageAlt: "A plate of spiced rice and chicken" },
  { id: "fish-curry", name: "Fish Curry", category: "Kitchen", description: "A kitchen dish listed in public restaurant descriptions. Ask about availability.", price: 950, image: photos.biryani, imageAlt: "A freshly plated main course" },
  { id: "waffles", name: "Waffles", category: "Kitchen", description: "A sweet café treat mentioned in public listings.", price: 520, image: photos.waffles, imageAlt: "Golden waffles with fruit" }
];

export const featuredProducts = products.filter((product) => product.featured);

export const reviewHighlights = [
  { number: "4.7/5", label: "Tripadvisor", detail: "30 reviews", href: business.tripadvisor },
  { number: "4.3/5", label: "Google listing", detail: "215 reviews", href: activeBranch.mapsUrl },
  { number: "01", label: "Bakery ranking", detail: "Tripadvisor · Meru Town", href: business.tripadvisor }
];

export const deliveryFeeDemo = 200;

export const formatKES = (value: number) =>
  new Intl.NumberFormat("en-KE", { style: "currency", currency: "KES", maximumFractionDigits: 0 }).format(value);

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}

export function getBranchBySlug(slug: string) {
  return branches.find((branch) => branch.slug === slug);
}

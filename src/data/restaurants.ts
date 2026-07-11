export type FoodItem = {
  id: string
  name: string
  description: string
  price: number
  category: string
  isVeg: boolean
  isBestseller?: boolean
  image: string
}

export type Restaurant = {
  id: string
  name: string
  cuisines: string[]
  rating: number
  ratingCount: string
  deliveryTime: number
  deliveryFee: number
  minOrder: number
  distance: string
  image: string
  offer?: string
  isNew?: boolean
  category: string
  address: string
  menu: FoodItem[]
}

export type Category = {
  id: string
  name: string
  emoji: string
}

export const categories: Category[] = [
  { id: "biryani", name: "Biryani", emoji: "🍛" },
  { id: "pizza", name: "Pizza", emoji: "🍕" },
  { id: "burger", name: "Burger", emoji: "🍔" },
  { id: "chinese", name: "Chinese", emoji: "🍜" },
  { id: "sushi", name: "Sushi", emoji: "🍣" },
  { id: "desserts", name: "Desserts", emoji: "🍰" },
  { id: "north-indian", name: "North Indian", emoji: "🫕" },
  { id: "healthy", name: "Healthy", emoji: "🥗" },
  { id: "pasta", name: "Pasta", emoji: "🍝" },
  { id: "sandwich", name: "Sandwich", emoji: "🥪" },
]

export const restaurants: Restaurant[] = [
  {
    id: "r1",
    name: "Spice Garden",
    cuisines: ["North Indian", "Mughlai", "Biryani"],
    rating: 4.5,
    ratingCount: "2.1k",
    deliveryTime: 30,
    deliveryFee: 0,
    minOrder: 200,
    distance: "1.2 km",
    image: "/restaurant-spice-garden.webp",
    offer: "60% OFF up to ₹120",
    category: "biryani",
    address: "45, MG Road, Bangalore 560001",
    menu: [
      {
        id: "m1",
        name: "Chicken Biryani",
        description: "Aromatic basmati rice cooked with tender chicken, whole spices and saffron",
        price: 299,
        category: "Rice & Biryani",
        isVeg: false,
        isBestseller: true,
        image: "/food-biryani.webp",
      },
      {
        id: "m2",
        name: "Paneer Butter Masala",
        description: "Fresh paneer cubes in rich tomato-butter gravy with cashew paste",
        price: 259,
        category: "Curries",
        isVeg: true,
        isBestseller: true,
        image: "/food-paneer.webp",
      },
      {
        id: "m3",
        name: "Dal Tadka",
        description: "Yellow lentils tempered with ghee, cumin and dried red chilies",
        price: 179,
        category: "Curries",
        isVeg: true,
        image: "/food-dal.webp",
      },
      {
        id: "m4",
        name: "Garlic Naan",
        description: "Soft bread baked in tandoor, brushed with garlic butter",
        price: 59,
        category: "Breads",
        isVeg: true,
        image: "/food-naan.webp",
      },
      {
        id: "m5",
        name: "Mutton Rogan Josh",
        description: "Tender mutton cooked with Kashmiri spices in aromatic red gravy",
        price: 389,
        category: "Curries",
        isVeg: false,
        image: "/food-mutton.webp",
      },
    ],
  },
  {
    id: "r2",
    name: "Pizza Republic",
    cuisines: ["Pizza", "Italian", "Pasta"],
    rating: 4.3,
    ratingCount: "1.4k",
    deliveryTime: 25,
    deliveryFee: 29,
    minOrder: 299,
    distance: "0.8 km",
    image: "/restaurant-pizza.webp",
    offer: "Buy 1 Get 1 Free",
    isNew: false,
    category: "pizza",
    address: "12, Brigade Road, Bangalore 560001",
    menu: [
      {
        id: "p1",
        name: "Margherita Pizza",
        description: "Classic pizza with San Marzano tomato sauce, fresh mozzarella and basil",
        price: 349,
        category: "Pizzas",
        isVeg: true,
        isBestseller: true,
        image: "/food-margherita.webp",
      },
      {
        id: "p2",
        name: "Pepperoni Pizza",
        description: "Loaded with premium pepperoni slices, mozzarella on tangy tomato base",
        price: 449,
        category: "Pizzas",
        isVeg: false,
        isBestseller: true,
        image: "/food-pepperoni.webp",
      },
      {
        id: "p3",
        name: "Pasta Arrabiata",
        description: "Penne tossed in spicy tomato sauce with garlic and fresh herbs",
        price: 249,
        category: "Pasta",
        isVeg: true,
        image: "/food-pasta.webp",
      },
      {
        id: "p4",
        name: "Caesar Salad",
        description: "Crisp romaine lettuce with Caesar dressing, croutons and parmesan",
        price: 199,
        category: "Salads",
        isVeg: true,
        image: "/food-salad.webp",
      },
    ],
  },
  {
    id: "r3",
    name: "Burger Barn",
    cuisines: ["Burgers", "American", "Fries"],
    rating: 4.4,
    ratingCount: "3.2k",
    deliveryTime: 20,
    deliveryFee: 0,
    minOrder: 150,
    distance: "0.5 km",
    image: "/restaurant-burger.webp",
    offer: "Free delivery",
    category: "burger",
    address: "8, Indiranagar, Bangalore 560038",
    menu: [
      {
        id: "b1",
        name: "Classic Beef Burger",
        description: "Juicy 150g beef patty with lettuce, tomato, pickles and special sauce",
        price: 299,
        category: "Burgers",
        isVeg: false,
        isBestseller: true,
        image: "/food-burger.webp",
      },
      {
        id: "b2",
        name: "Veggie Delight Burger",
        description: "Crispy veggie patty with avocado, cucumber and chipotle mayo",
        price: 229,
        category: "Burgers",
        isVeg: true,
        isBestseller: true,
        image: "/food-veggie-burger.webp",
      },
      {
        id: "b3",
        name: "Loaded Fries",
        description: "Crispy fries loaded with cheese sauce, jalapeños and sour cream",
        price: 179,
        category: "Sides",
        isVeg: true,
        image: "/food-fries.webp",
      },
      {
        id: "b4",
        name: "Chicken Crispy Burger",
        description: "Fried chicken breast with coleslaw and honey mustard on brioche bun",
        price: 269,
        category: "Burgers",
        isVeg: false,
        image: "/food-chicken-burger.webp",
      },
    ],
  },
  {
    id: "r4",
    name: "Dragon Palace",
    cuisines: ["Chinese", "Thai", "Pan Asian"],
    rating: 4.2,
    ratingCount: "987",
    deliveryTime: 35,
    deliveryFee: 49,
    minOrder: 250,
    distance: "2.1 km",
    image: "/restaurant-chinese.webp",
    category: "chinese",
    address: "22, Koramangala, Bangalore 560034",
    menu: [
      {
        id: "c1",
        name: "Kung Pao Chicken",
        description: "Diced chicken with peanuts, vegetables in spicy Sichuan sauce",
        price: 319,
        category: "Mains",
        isVeg: false,
        isBestseller: true,
        image: "/food-kungpao.webp",
      },
      {
        id: "c2",
        name: "Veg Spring Rolls",
        description: "Crispy rolls filled with mixed vegetables and glass noodles",
        price: 159,
        category: "Starters",
        isVeg: true,
        image: "/food-springrolls.webp",
      },
      {
        id: "c3",
        name: "Hakka Noodles",
        description: "Stir-fried noodles with vegetables in savory soy-chili sauce",
        price: 219,
        category: "Noodles",
        isVeg: true,
        isBestseller: true,
        image: "/food-noodles.webp",
      },
    ],
  },
  {
    id: "r5",
    name: "Sakura Sushi Bar",
    cuisines: ["Japanese", "Sushi", "Ramen"],
    rating: 4.7,
    ratingCount: "1.8k",
    deliveryTime: 40,
    deliveryFee: 79,
    minOrder: 500,
    distance: "3.5 km",
    image: "/restaurant-sushi.webp",
    isNew: true,
    category: "sushi",
    address: "56, Lavelle Road, Bangalore 560001",
    menu: [
      {
        id: "s1",
        name: "Salmon Nigiri (6 pcs)",
        description: "Hand-pressed sushi rice topped with premium Atlantic salmon",
        price: 549,
        category: "Nigiri",
        isVeg: false,
        isBestseller: true,
        image: "/food-sushi.webp",
      },
      {
        id: "s2",
        name: "California Roll (8 pcs)",
        description: "Crab stick, avocado and cucumber in inside-out roll with sesame",
        price: 399,
        category: "Rolls",
        isVeg: false,
        image: "/food-california-roll.webp",
      },
      {
        id: "s3",
        name: "Tonkotsu Ramen",
        description: "Rich pork bone broth with chashu pork, soft egg and nori",
        price: 449,
        category: "Ramen",
        isVeg: false,
        isBestseller: true,
        image: "/food-ramen.webp",
      },
    ],
  },
  {
    id: "r6",
    name: "The Dessert Lab",
    cuisines: ["Desserts", "Ice Cream", "Cakes"],
    rating: 4.6,
    ratingCount: "2.5k",
    deliveryTime: 20,
    deliveryFee: 0,
    minOrder: 199,
    distance: "1.0 km",
    image: "/restaurant-desserts.webp",
    offer: "20% OFF on orders above ₹400",
    category: "desserts",
    address: "33, Indira Nagar, Bangalore 560038",
    menu: [
      {
        id: "d1",
        name: "Belgian Chocolate Lava Cake",
        description: "Warm chocolate cake with molten center, served with vanilla ice cream",
        price: 249,
        category: "Cakes",
        isVeg: true,
        isBestseller: true,
        image: "/food-lavacake.webp",
      },
      {
        id: "d2",
        name: "Mango Gelato",
        description: "Creamy Italian-style ice cream made with Alphonso mangoes",
        price: 149,
        category: "Ice Cream",
        isVeg: true,
        image: "/food-gelato.webp",
      },
      {
        id: "d3",
        name: "Tiramisu",
        description: "Classic Italian dessert with espresso-soaked ladyfingers and mascarpone",
        price: 229,
        category: "Cakes",
        isVeg: true,
        isBestseller: true,
        image: "/food-tiramisu.webp",
      },
    ],
  },
]

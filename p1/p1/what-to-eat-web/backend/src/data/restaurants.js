// Rich demo data for restaurants (seed)
// 12 restaurants, each with 5 menu items (total >= 60 dishes)
module.exports = [
  { id: 1, name: 'Tasty Pizza', cuisine: 'Italian', rating: 4.6, eta: '20-30 mins', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=781&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', menu: [
      { id: '1-1', name: 'Margherita Pizza', price: 299 },
      { id: '1-2', name: 'Pepperoni Pizza', price: 349 },
      { id: '1-3', name: 'Four Cheese Pizza', price: 379 },
      { id: '1-4', name: 'Garlic Bread', price: 99 },
      { id: '1-5', name: 'Pesto Veggie', price: 329 }
    ]
  },
  { id: 2, name: 'Burger Hub', cuisine: 'Fast Food', rating: 4.3, eta: '15-25 mins', img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=60', menu: [
      { id: '2-1', name: 'Classic Beef Burger', price: 249 },
      { id: '2-2', name: 'Double Cheese Burger', price: 299 },
      { id: '2-3', name: 'Veggie Burger', price: 199 },
      { id: '2-4', name: 'Large Fries', price: 89 },
      { id: '2-5', name: 'Chocolate Shake', price: 119 }
    ]
  },
  { id: 3, name: 'Curry House', cuisine: 'North Indian', rating: 4.7, eta: '30-40 mins', img: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?q=80&w=749&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', menu: [
      { id: '3-1', name: 'Butter Chicken', price: 299 },
      { id: '3-2', name: 'Paneer Tikka Masala', price: 249 },
      { id: '3-3', name: 'Chicken Biryani', price: 269 },
      { id: '3-4', name: 'Naan Basket', price: 69 },
      { id: '3-5', name: 'Raita & Salad', price: 59 }
    ]
  },
  { id: 4, name: 'Dragon Wok', cuisine: 'Chinese', rating: 4.2, eta: '25-35 mins', img: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', menu: [
      { id: '4-1', name: 'Kung Pao Chicken', price: 260 },
      { id: '4-2', name: 'Veg Fried Rice', price: 140 },
      { id: '4-3', name: 'Chilli Paneer', price: 220 },
      { id: '4-4', name: 'Spring Rolls', price: 120 },
      { id: '4-5', name: 'Honey Chilli Potatoes', price: 160 }
    ]
  },
  { id: 5, name: 'Sushi Central', cuisine: 'Japanese', rating: 4.7, eta: '20-30 mins', img: 'https://images.unsplash.com/photo-1546069901-eacef0df6022?auto=format&fit=crop&w=900&q=60', menu: [
      { id: '5-1', name: 'Salmon Nigiri (2 pcs)', price: 280 },
      { id: '5-2', name: 'California Roll', price: 320 },
      { id: '5-3', name: 'Miso Soup', price: 90 },
      { id: '5-4', name: 'Tuna Sashimi', price: 350 },
      { id: '5-5', name: 'Tempura Prawns', price: 240 }
    ]
  },
  { id: 6, name: 'Coastal Flavours', cuisine: 'South Indian', rating: 4.5, eta: '18-28 mins', img: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=900&q=60', menu: [
      { id: '6-1', name: 'Masala Dosa', price: 120 },
      { id: '6-2', name: 'Idli (3 pcs)', price: 60 },
      { id: '6-3', name: 'Medu Vada', price: 50 },
      { id: '6-4', name: 'Chettinad Chicken', price: 249 },
      { id: '6-5', name: 'Filter Coffee', price: 40 }
    ]
  },
  { id: 7, name: 'Kolkata Khao', cuisine: 'Bengali', rating: 4.4, eta: '28-38 mins', img: 'https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=900&q=60', menu: [
      { id: '7-1', name: 'Kosha Mangsho', price: 299 },
      { id: '7-2', name: 'Fish Curry', price: 320 },
      { id: '7-3', name: 'Luchi (4 pcs)', price: 120 },
      { id: '7-4', name: 'Mishti Doi', price: 90 },
      { id: '7-5', name: 'Puchka (6 pcs)', price: 80 }
    ]
  },
  { id: 8, name: 'Goa Spice', cuisine: 'Goan', rating: 4.3, eta: '30-40 mins', img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=60', menu: [
      { id: '8-1', name: 'Prawn Balchao', price: 359 },
      { id: '8-2', name: 'Goan Fish Curry', price: 299 },
      { id: '8-3', name: 'Pao', price: 40 },
      { id: '8-4', name: 'Sorpotel', price: 289 },
      { id: '8-5', name: 'Feni Cocktail', price: 199 }
    ]
  },
  { id: 9, name: 'Punjab Junction', cuisine: 'Punjabi', rating: 4.6, eta: '22-32 mins', img: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=900&q=60', menu: [
      { id: '9-1', name: 'Sarson da Saag', price: 220 },
      { id: '9-2', name: 'Makki di Roti', price: 60 },
      { id: '9-3', name: 'Amritsari Kulcha', price: 149 },
      { id: '9-4', name: 'Butter Chicken', price: 319 },
      { id: '9-5', name: 'Lassi', price: 90 }
    ]
  },
  { id: 10, name: 'Hyderabad Biryani House', cuisine: 'Hyderabadi', rating: 4.8, eta: '30-40 mins', img: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=900&q=60', menu: [
      { id: '10-1', name: 'Hyderabadi Chicken Biryani', price: 329 },
      { id: '10-2', name: 'Mutton Biryani', price: 379 },
      { id: '10-3', name: 'Mirchi ka Salan', price: 139 },
      { id: '10-4', name: 'Kheema Pulao', price: 249 },
      { id: '10-5', name: 'Double Ka Meetha', price: 119 }
    ]
  },
  { id: 11, name: 'Street Spice (Chaat)', cuisine: 'Street Food', rating: 4.2, eta: '12-20 mins', img: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=900&q=60', menu: [
      { id: '11-1', name: 'Pani Puri (8 pcs)', price: 80 },
      { id: '11-2', name: 'Bhel Puri', price: 90 },
      { id: '11-3', name: 'Aloo Tikki', price: 70 },
      { id: '11-4', name: 'Dahi Bhalla', price: 85 },
      { id: '11-5', name: 'Samosa (2 pcs)', price: 60 }
    ]
  },
  { id: 12, name: 'Northeast Nibbles', cuisine: 'Northeastern', rating: 4.4, eta: '28-36 mins', img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=60', menu: [
      { id: '12-1', name: 'Smoked Pork with Bamboo Shoot', price: 320 },
      { id: '12-2', name: 'Thukpa', price: 180 },
      { id: '12-3', name: 'Aloo Pitika', price: 110 },
      { id: '12-4', name: 'Assamese Fish Curry', price: 279 },
      { id: '12-5', name: 'Naga Chili Chicken', price: 299 }
    ]
  }
];

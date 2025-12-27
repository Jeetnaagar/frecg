
import React from 'react';

export const RESTAURANT_INFO = {
  name: "The French Laundry",
  chef: "Thomas Keller",
  location: "6540 Washington Street, Yountville, CA 94599",
  reservationUrl: "https://www.exploretock.com/thefrenchlaundry",
  philosophy: "Our philosophy is simple: to provide the best possible ingredients, prepared with the utmost care and respect, served in a beautiful environment by a staff dedicated to excellence."
};

export const CHEFS_TASTING_MENU = [
  { name: "Oysters and Pearls", description: "Sabayon of Pearl Tapioca with Island Creek Oysters and Regiis Ova Caviar" },
  { name: "Garden Vegetable Velouté", description: "Seasonal harvest from our Culinary Garden, toasted brioche croutons" },
  { name: "Slow Poached Atlantic Halibut", description: "Sweet pea emulsion, baby carrots, and garden mint" },
  { name: "Herb Roasted Elysian Fields Farm Lamb", description: "Glazed parsnips, black trumpet mushrooms, and lamb jus" },
  { name: "Selection of Fine Cheeses", description: "Artisanal cheeses accompanied by seasonal honeycomb and nuts" },
  { name: "Assortment of Desserts", description: "Fruit, Ice Cream, Chocolate and Candies" }
];

export const VEGETABLE_TASTING_MENU = [
  { name: "Garden Radish Salad", description: "Whipped goat cheese, toasted hazelnuts, and lemon vinaigrette" },
  { name: "Roasted Sunchoke Soup", description: "Black truffle shavings and chive oil" },
  { name: "Hand-Cut Fettuccine", description: "Shaved Regiis Ova truffles and aged parmesan" },
  { name: "Garden Carrot Wellington", description: "Puff pastry, spinach, and vegetable reduction" },
  { name: "Meyer Lemon Tart", description: "Toasted meringue and candied zest" }
];

export const Icons = {
  MapPin: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
  ),
  Calendar: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
  ),
  Info: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
  ),
  ChevronRight: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
  ),
  Send: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
  ),
  Sparkles: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M3 5h4"/><path d="M21 17v4"/><path d="M19 19h4"/></svg>
  )
};

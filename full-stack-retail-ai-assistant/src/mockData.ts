// =============================================================================
// Frontend Mock Data — used when backend is unreachable
// =============================================================================

export const MOCK_CATALOG = [
  { sku:"SKU-1000", name:"Wireless Noise-Cancelling Headphones", brand:"Sony",    category:"Electronics",           price:4999,  discounted_price:3799, currency:"INR", rating:4.5, review_count:1240, stock:120, availability:"In Stock",    promotion:"10% off with code SAVE10",         return_policy:"30-day return with original packaging.", description:"Sony Wireless Noise-Cancelling Headphones — a top-rated electronics product.", image_url:"", product_url:"#", tags:["electronics","sony","wireless"] },
  { sku:"SKU-1001", name:"4K Smart LED TV 55 inch",              brand:"Samsung", category:"Electronics",           price:45999, discounted_price:38999,currency:"INR", rating:4.7, review_count:890,  stock:35,  availability:"In Stock",    promotion:null,                               return_policy:"30-day return with original packaging.", description:"Samsung 4K Smart LED TV 55 inch — premium viewing experience.", image_url:"", product_url:"#", tags:["electronics","samsung","tv"] },
  { sku:"SKU-1002", name:"True Wireless Earbuds",                brand:"Apple",   category:"Electronics",           price:2499,  discounted_price:1999, currency:"INR", rating:4.3, review_count:2100, stock:340, availability:"In Stock",    promotion:"Buy 1 Get 1 50% off",              return_policy:"30-day return with original packaging.", description:"Apple True Wireless Earbuds — seamless audio experience.", image_url:"", product_url:"#", tags:["electronics","apple","earbuds"] },
  { sku:"SKU-1025", name:"Men's Slim Fit Chinos",                brand:"Levi's",  category:"Clothing",              price:1299,  discounted_price:999,  currency:"INR", rating:4.2, review_count:580,  stock:280, availability:"In Stock",    promotion:null,                               return_policy:"60-day hassle-free return.", description:"Levi's Men's Slim Fit Chinos — stylish and comfortable.", image_url:"", product_url:"#", tags:["clothing","levis","chinos"] },
  { sku:"SKU-1026", name:"Women's Floral Maxi Dress",            brand:"Zara",    category:"Clothing",              price:1599,  discounted_price:1299, currency:"INR", rating:4.4, review_count:340,  stock:190, availability:"In Stock",    promotion:"Extra 15% off for loyalty members",return_policy:"60-day hassle-free return.", description:"Zara Women's Floral Maxi Dress — elegant summer wear.", image_url:"", product_url:"#", tags:["clothing","zara","dress"] },
  { sku:"SKU-1040", name:"Stainless Steel Pressure Cooker 5L",  brand:"Prestige",category:"Home & Kitchen",        price:1899,  discounted_price:1499, currency:"INR", rating:4.6, review_count:920,  stock:145, availability:"In Stock",    promotion:null,                               return_policy:"45-day return. Non-perishable items only.", description:"Prestige Pressure Cooker — built to last.", image_url:"", product_url:"#", tags:["home","prestige","cookware"] },
  { sku:"SKU-1044", name:"Air Fryer 4L Digital",                brand:"Philips", category:"Home & Kitchen",        price:6499,  discounted_price:5299, currency:"INR", rating:4.7, review_count:760,  stock:78,  availability:"In Stock",    promotion:"Flash sale – 20% off today only",  return_policy:"45-day return. Appliances carry 1-year warranty.", description:"Philips Air Fryer 4L Digital — healthy cooking made easy.", image_url:"", product_url:"#", tags:["home","philips","airfryer"] },
  { sku:"SKU-1055", name:"Adjustable Dumbbell Set 20kg",         brand:"Decathlon",category:"Sports & Fitness",    price:4999,  discounted_price:3999, currency:"INR", rating:4.6, review_count:440,  stock:55,  availability:"Low Stock",   promotion:null,                               return_policy:"30-day return. Equipment must be unused.", description:"Decathlon Adjustable Dumbbell Set 20kg — versatile home gym.", image_url:"", product_url:"#", tags:["sports","decathlon","dumbbell"] },
  { sku:"SKU-1056", name:"Yoga Mat 6mm Anti-Slip",               brand:"Decathlon",category:"Sports & Fitness",    price:899,   discounted_price:749,  currency:"INR", rating:4.5, review_count:1560, stock:385, availability:"In Stock",    promotion:"Free shipping on orders above ₹999",return_policy:"30-day return. Equipment must be unused.", description:"Decathlon Yoga Mat 6mm — perfect for all yoga styles.", image_url:"", product_url:"#", tags:["sports","decathlon","yoga"] },
  { sku:"SKU-1070", name:"Vitamin C Face Serum 30ml",            brand:"Mamaearth",category:"Beauty & Personal Care",price:799,  discounted_price:649,  currency:"INR", rating:4.5, review_count:2300, stock:480, availability:"In Stock",    promotion:"10% off with code SAVE10",         return_policy:"15-day return for unopened products only.", description:"Mamaearth Vitamin C Face Serum — brightening formula.", image_url:"", product_url:"#", tags:["beauty","mamaearth","serum"] },
  { sku:"SKU-1085", name:"Python Crash Course 3rd Ed",           brand:"Penguin", category:"Books & Stationery",   price:699,   discounted_price:549,  currency:"INR", rating:4.8, review_count:1800, stock:205, availability:"In Stock",    promotion:null,                               return_policy:"30-day return for undamaged items.", description:"Python Crash Course 3rd Edition — best-selling programming book.", image_url:"", product_url:"#", tags:["books","penguin","python"] },
  { sku:"SKU-1086", name:"Atomic Habits by James Clear",         brand:"Penguin", category:"Books & Stationery",   price:499,   discounted_price:399,  currency:"INR", rating:4.9, review_count:4200, stock:640, availability:"In Stock",    promotion:"Buy 1 Get 1 50% off",              return_policy:"30-day return for undamaged items.", description:"Atomic Habits — the life-changing million copy bestseller.", image_url:"", product_url:"#", tags:["books","penguin","habits"] },
  { sku:"SKU-1100", name:"LEGO Classic Bricks 500pc",            brand:"Lego",    category:"Toys & Games",         price:2999,  discounted_price:2499, currency:"INR", rating:4.8, review_count:680,  stock:88,  availability:"In Stock",    promotion:null,                               return_policy:"30-day return. Age verification required.", description:"LEGO Classic Bricks 500pc — endless creativity for all ages.", image_url:"", product_url:"#", tags:["toys","lego","bricks"] },
  { sku:"SKU-1115", name:"Organic Honey 500g Raw",               brand:"Patanjali",category:"Grocery & Gourmet",   price:499,   discounted_price:399,  currency:"INR", rating:4.7, review_count:980,  stock:540, availability:"In Stock",    promotion:null,                               return_policy:"7-day return for non-perishable items.", description:"Patanjali Organic Honey 500g Raw — pure and natural.", image_url:"", product_url:"#", tags:["grocery","patanjali","honey"] },
  { sku:"SKU-1019", name:"Laptop 15.6 inch i5 16GB RAM",         brand:"LG",      category:"Electronics",           price:59999, discounted_price:52999,currency:"INR", rating:4.7, review_count:310,  stock:30,  availability:"Low Stock",   promotion:"Extra 15% off for loyalty members",return_policy:"30-day return with original packaging.", description:"LG Laptop 15.6 inch i5 16GB RAM — powerful performance.", image_url:"", product_url:"#", tags:["electronics","lg","laptop"] },
  { sku:"SKU-1063", name:"Massage Gun Deep Tissue",              brand:"Puma",    category:"Sports & Fitness",      price:5999,  discounted_price:4799, currency:"INR", rating:4.6, review_count:280,  stock:68,  availability:"In Stock",    promotion:"Combo deal: buy 2, save ₹200",     return_policy:"30-day return. Equipment must be unused.", description:"Puma Massage Gun Deep Tissue — professional muscle recovery.", image_url:"", product_url:"#", tags:["sports","puma","massage"] },
];

export const MOCK_ANALYTICS = {
  daily_queries: [
    { day:"Mon", total:1240, resolved:1102, escalated:138 },
    { day:"Tue", total:1385, resolved:1250, escalated:135 },
    { day:"Wed", total:1520, resolved:1388, escalated:132 },
    { day:"Thu", total:1190, resolved:1071, escalated:119 },
    { day:"Fri", total:1650, resolved:1518, escalated:132 },
    { day:"Sat", total:1820, resolved:1693, escalated:127 },
    { day:"Sun", total:1470, resolved:1352, escalated:118 },
  ],
  intent_distribution: [
    { intent:"Product Info",   count:3842, pct:38 },
    { intent:"Price Query",    count:2516, pct:25 },
    { intent:"Availability",   count:1811, pct:18 },
    { intent:"Return Policy",  count:1007, pct:10 },
    { intent:"Recommendation", count:604,  pct:6  },
    { intent:"Complaint",      count:302,  pct:3  },
  ],
  csat_trend: [
    { month:"Jan", score:3.2 },
    { month:"Feb", score:3.4 },
    { month:"Mar", score:3.6 },
    { month:"Apr", score:3.9 },
    { month:"May", score:4.1 },
    { month:"Jun", score:4.3 },
    { month:"Jul", score:4.5 },
  ],
  resolution_rate:        92.4,
  avg_response_time_sec:  1.8,
  escalation_rate:        7.6,
  queries_today:          1470,
  agent_hours_saved_week: 312,
  top_products_queried: [
    { name:"Wireless Headphones", queries:342 },
    { name:"Air Fryer 4L",        queries:288 },
    { name:"Yoga Mat",            queries:261 },
    { name:"Vitamin C Serum",     queries:234 },
    { name:"Laptop 15.6 i5",      queries:219 },
  ],
};

export const MOCK_CATEGORIES = [
  { name:"Electronics",           count:25 },
  { name:"Clothing",              count:15 },
  { name:"Home & Kitchen",        count:15 },
  { name:"Sports & Fitness",      count:15 },
  { name:"Beauty & Personal Care",count:15 },
  { name:"Books & Stationery",    count:15 },
  { name:"Toys & Games",          count:15 },
  { name:"Grocery & Gourmet",     count:15 },
];

export const MOCK_SAMPLE_QUERIES = [
  "What's the price of the wireless headphones?",
  "Do you have any laptops under ₹60,000?",
  "What is your return policy for electronics?",
  "Is the Air Fryer 4L in stock?",
  "Can I get a discount on sports equipment?",
  "Tell me about the Yoga Mat",
  "Which protein bars do you sell?",
  "Do you have any discounts on clothing?",
  "What's the warranty on the Robot Vacuum?",
  "I need a gift for a 5-year-old, what do you recommend?",
  "Show me all products under ₹500",
  "Compare the headphones vs earbuds",
  "Is the chess set handcrafted?",
  "Can I return an opened beauty product?",
  "What are your best-rated books?",
];

export interface Product {
  sku: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  discounted_price: number;
  currency: string;
  rating: number;
  review_count: number;
  stock: number;
  availability: string;
  promotion: string | null;
  return_policy: string;
  description: string;
  image_url: string;
  product_url: string;
  tags: string[];
}

// ── Smart demo-mode chat responses ───────────────────────────────────────────
function findProducts(query: string): Product[] {
  const q = query.toLowerCase();
  return MOCK_CATALOG.filter(p =>
    p.name.toLowerCase().includes(q.split(" ")[0]) ||
    p.category.toLowerCase().split(" ").some(w => q.includes(w)) ||
    p.brand.toLowerCase().includes(q.split(" ")[0]) ||
    p.tags.some(t => q.includes(t))
  ).slice(0, 3);
}

export function generateDemoResponse(message: string): { reply: string; products: Product[]; intent: string } {
  const q = message.toLowerCase();
  let intent = "General Query";
  if (/price|cost|how much|discount|offer/.test(q))    intent = "Price Query";
  else if (/return|refund|exchange|warranty/.test(q))  intent = "Return Policy";
  else if (/stock|available|delivery/.test(q))         intent = "Availability";
  else if (/recommend|suggest|best|gift/.test(q))       intent = "Recommendation";
  else if (/compare|vs|difference|better/.test(q))      intent = "Comparison";
  else if (/tell|about|details|what is/.test(q))        intent = "Product Info";

  const products = findProducts(message);
  const frustrated = /frustrat|angry|terrible|awful|unacceptable/.test(q);
  const empathy = frustrated ? "I sincerely apologize for any inconvenience caused. Let me help you right away.\n\n" : "";

  if (products.length === 0) {
    return {
      reply: `${empathy}I searched our catalog for **"${message}"** but couldn't find an exact match. You can browse all categories from the **Catalog** tab, or try a different search term like "headphones", "yoga mat", or "laptop".\n\nIs there anything else I can help you with? 😊`,
      products: [],
      intent,
    };
  }

  const p = products[0];
  const discount = p.price - p.discounted_price;
  const discPct = Math.round((discount / p.price) * 100);
  const promoLine = p.promotion ? `\n\n🎉 **Active Promotion:** ${p.promotion}` : "";
  const stockLine = p.availability !== "In Stock"
    ? `\n\n⚠️ This item is **${p.availability}**. Consider checking similar products in the catalog.`
    : "";

  const replyMap: Record<string, string> = {
    "Price Query":    `${empathy}Here's the pricing for **${p.name}**:\n\n- 💰 Original Price: ~~₹${p.price.toLocaleString('en-IN')}~~\n- ✅ Discounted Price: **₹${p.discounted_price.toLocaleString('en-IN')}** (Save ${discPct}%)\n- 📦 Availability: **${p.availability}**${promoLine}${stockLine}\n\nWould you like to know more about its features or return policy?`,
    "Return Policy":  `${empathy}Here's the return policy for **${p.name}** (${p.category}):\n\n🔄 **${p.return_policy}**\n\n- Brand: ${p.brand}\n- Price: ₹${p.discounted_price.toLocaleString('en-IN')}\n- Rating: ⭐ ${p.rating}/5\n\nNeed help with anything else?`,
    "Availability":   `${empathy}Here's the availability status for **${p.name}**:\n\n- 📦 Status: **${p.availability}** (${p.stock} units left)\n- 💰 Price: ₹${p.discounted_price.toLocaleString('en-IN')}\n- ⭐ Rating: ${p.rating}/5 (${p.review_count.toLocaleString()} reviews)${stockLine}${promoLine}\n\nWant me to notify you when it's back in stock?`,
    "Recommendation": `${empathy}Based on your query, I'd recommend **${p.name}** by *${p.brand}*:\n\n- ⭐ Rating: **${p.rating}/5** (${p.review_count.toLocaleString()} reviews)\n- 💰 Price: ₹${p.discounted_price.toLocaleString('en-IN')} ~~₹${p.price.toLocaleString('en-IN')}~~\n- 📦 Availability: **${p.availability}**\n- 🔄 Return: ${p.return_policy}${promoLine}\n\nWould you like to see more options or compare products?`,
    "Comparison":     products.length >= 2
      ? `${empathy}Here's a quick comparison:\n\n| Feature | ${products[0].name} | ${products[1].name} |\n|---------|------|------|\n| **Brand** | ${products[0].brand} | ${products[1].brand} |\n| **Price** | ₹${products[0].discounted_price.toLocaleString('en-IN')} | ₹${products[1].discounted_price.toLocaleString('en-IN')} |\n| **Rating** | ⭐ ${products[0].rating}/5 | ⭐ ${products[1].rating}/5 |\n| **Stock** | ${products[0].availability} | ${products[1].availability} |\n\nWhich one interests you more?`
      : `${empathy}I found **${p.name}** by *${p.brand}* at ₹${p.discounted_price.toLocaleString('en-IN')} — ⭐ ${p.rating}/5. Could you clarify what you'd like to compare it with?`,
  };

  const reply = replyMap[intent] ?? (
    `${empathy}Great news! Here's what I found:\n\n**${p.name}** by *${p.brand}*\n- 💰 Price: ~~₹${p.price.toLocaleString('en-IN')}~~ → **₹${p.discounted_price.toLocaleString('en-IN')}**\n- 📦 Availability: **${p.availability}** (${p.stock} units)\n- ⭐ Rating: **${p.rating}/5** (${p.review_count.toLocaleString()} reviews)\n- 🏷️ Category: ${p.category}\n- 🔄 Return Policy: ${p.return_policy}${promoLine}\n\nWould you like more details, comparisons, or recommendations?`
  );

  return { reply, products, intent };
}

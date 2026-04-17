# =============================================================================
# Mock Product Catalog — Retail AI Customer Service Assistant
# 200 synthetic SKUs across 8 categories
# =============================================================================

from datetime import date, timedelta
import random

CATEGORIES = [
    "Electronics", "Clothing", "Home & Kitchen",
    "Sports & Fitness", "Beauty & Personal Care",
    "Books & Stationery", "Toys & Games", "Grocery & Gourmet"
]

RETURN_POLICIES = {
    "Electronics":            "30-day return with original packaging. Damaged/defective items replaced within 7 days.",
    "Clothing":               "60-day hassle-free return or exchange. Items must be unworn with tags attached.",
    "Home & Kitchen":         "45-day return. Non-perishable items only. Appliances carry a 1-year warranty.",
    "Sports & Fitness":       "30-day return. Equipment must be unused and in original condition.",
    "Beauty & Personal Care": "15-day return for unopened products only. Hygienic seal must be intact.",
    "Books & Stationery":     "30-day return for undamaged items. Digital downloads are non-refundable.",
    "Toys & Games":           "30-day return. Choking-hazard items require age verification before refund.",
    "Grocery & Gourmet":      "7-day return for non-perishable items. Perishables are non-returnable.",
}

PROMOTIONS = [
    None, None, None,          # most products have no active promo
    "10% off with code SAVE10",
    "Buy 1 Get 1 50% off",
    "Free shipping on orders above ₹999",
    "Extra 15% off for loyalty members",
    "Flash sale – 20% off today only",
    "Combo deal: buy 2, save ₹200",
]

BRANDS = {
    "Electronics":            ["Samsung", "Apple", "Sony", "Bosch", "LG", "OnePlus", "Philips"],
    "Clothing":               ["Zara", "H&M", "Levi's", "Nike", "Adidas", "Peter England", "Van Heusen"],
    "Home & Kitchen":         ["Prestige", "Pigeon", "Milton", "Cello", "Solimo", "Wonderchef"],
    "Sports & Fitness":       ["Decathlon", "Cosco", "Nivia", "Yonex", "Puma", "Reebok"],
    "Beauty & Personal Care": ["Lakme", "Maybelline", "L'Oréal", "Dove", "Himalaya", "Biotique", "Mamaearth"],
    "Books & Stationery":     ["Penguin", "Harper Collins", "Camlin", "Classmate", "Staedtler"],
    "Toys & Games":           ["Lego", "Hot Wheels", "Funskool", "Hasbro", "Mattel", "Fisher-Price"],
    "Grocery & Gourmet":      ["Tata", "Nestlé", "Amul", "Patanjali", "Britannia", "ITC"],
}

_PRODUCT_SEEDS = [
    # Electronics
    ("Wireless Noise-Cancelling Headphones", "Electronics", 4999, 4.5, 120),
    ("4K Smart LED TV 55 inch",              "Electronics", 45999, 4.7, 35),
    ("True Wireless Earbuds",               "Electronics", 2499, 4.3, 340),
    ("Mechanical Gaming Keyboard",          "Electronics", 3799, 4.6, 88),
    ("USB-C Fast Charger 65W",              "Electronics", 999, 4.4, 510),
    ("Portable Bluetooth Speaker",          "Electronics", 1999, 4.2, 205),
    ("Laptop Stand Aluminium",              "Electronics", 1299, 4.5, 175),
    ("Smartwatch with AMOLED Display",      "Electronics", 8999, 4.6, 92),
    ("Wireless Gaming Mouse",               "Electronics", 2299, 4.4, 140),
    ("HD Webcam 1080p",                     "Electronics", 2799, 4.3, 68),
    ("Smart LED Bulb 9W Pack of 4",         "Electronics", 799, 4.1, 430),
    ("Action Camera 4K Waterproof",         "Electronics", 12999, 4.5, 47),
    ("Drone Mini Foldable",                 "Electronics", 18999, 4.4, 22),
    ("Robot Vacuum Cleaner",                "Electronics", 24999, 4.6, 18),
    ("Air Purifier HEPA 3-Stage",           "Electronics", 9999, 4.7, 55),
    ("Tablet 10.5 inch 128GB",              "Electronics", 22999, 4.5, 60),
    ("Smart Doorbell Wi-Fi",                "Electronics", 3499, 4.3, 95),
    ("Power Bank 20000mAh",                 "Electronics", 1799, 4.4, 380),
    ("Noise-Cancelling Neckband",           "Electronics", 1499, 4.2, 290),
    ("Laptop 15.6 inch i5 16GB RAM",        "Electronics", 59999, 4.7, 30),
    ("Smart Home Hub",                      "Electronics", 4499, 4.3, 42),
    ("LED Gaming Monitor 27 inch 144Hz",    "Electronics", 18999, 4.7, 28),
    ("Portable SSD 1TB",                    "Electronics", 7499, 4.6, 75),
    ("Wireless Charging Pad 15W",           "Electronics", 1299, 4.4, 210),
    ("Smart Plug Wi-Fi Pack of 2",          "Electronics", 999, 4.2, 320),

    # Clothing
    ("Men's Slim Fit Chinos",               "Clothing", 1299, 4.2, 280),
    ("Women's Floral Maxi Dress",           "Clothing", 1599, 4.4, 190),
    ("Unisex Hoodie 320GSM Fleece",         "Clothing", 1799, 4.6, 310),
    ("Men's Formal Dress Shirt",            "Clothing", 999, 4.3, 260),
    ("Women's High-Waist Joggers",          "Clothing", 1099, 4.5, 340),
    ("Kids Cotton Graphic Tee Pack of 3",   "Clothing", 699, 4.3, 450),
    ("Men's Waterproof Jacket",             "Clothing", 3499, 4.6, 85),
    ("Women's Leather Handbag",             "Clothing", 2999, 4.5, 70),
    ("Men's Running Shoes",                 "Clothing", 2499, 4.4, 165),
    ("Women's Ballet Flats",                "Clothing", 1299, 4.2, 200),
    ("Thermal Inner Wear Set",              "Clothing", 799, 4.1, 390),
    ("Men's Denim Jacket",                  "Clothing", 2199, 4.5, 110),
    ("Women's Ethnic Kurti",                "Clothing", 899, 4.3, 420),
    ("Unisex Cotton Socks Pack of 6",       "Clothing", 399, 4.2, 680),
    ("Men's Polo T-Shirt",                  "Clothing", 799, 4.4, 510),

    # Home & Kitchen
    ("Stainless Steel Pressure Cooker 5L",  "Home & Kitchen", 1899, 4.6, 145),
    ("Non-Stick Cookware Set 5pc",          "Home & Kitchen", 2499, 4.5, 98),
    ("Electric Kettle 1.5L",               "Home & Kitchen", 899, 4.4, 360),
    ("Mixer Grinder 750W 3 Jars",          "Home & Kitchen", 3299, 4.6, 112),
    ("Air Fryer 4L Digital",               "Home & Kitchen", 6499, 4.7, 78),
    ("Insulated Water Bottle 1L",          "Home & Kitchen", 699, 4.3, 520),
    ("Bamboo Cutting Board Set of 3",      "Home & Kitchen", 549, 4.2, 340),
    ("Microfibre Towel Set of 4",          "Home & Kitchen", 799, 4.4, 290),
    ("Sofa Cum Bed 3-Seater",             "Home & Kitchen", 18999, 4.5, 15),
    ("Memory Foam Pillow",                 "Home & Kitchen", 1299, 4.6, 210),
    ("Modular Wall Shelf 5-Tier",         "Home & Kitchen", 2199, 4.4, 65),
    ("Digital Kitchen Scale 5kg",         "Home & Kitchen", 649, 4.3, 430),
    ("Coffee French Press 600ml",         "Home & Kitchen", 999, 4.5, 180),
    ("LED Dimmable Desk Lamp",            "Home & Kitchen", 1199, 4.4, 155),
    ("Stainless Steel Lunch Box 3-Tier",  "Home & Kitchen", 499, 4.3, 610),

    # Sports & Fitness
    ("Adjustable Dumbbell Set 20kg",       "Sports & Fitness", 4999, 4.6, 55),
    ("Yoga Mat 6mm Anti-Slip",            "Sports & Fitness", 899, 4.5, 385),
    ("Resistance Bands Set of 5",         "Sports & Fitness", 699, 4.4, 470),
    ("Treadmill Electric 3HP",            "Sports & Fitness", 29999, 4.6, 12),
    ("Jump Rope Speed Cable",             "Sports & Fitness", 399, 4.3, 660),
    ("Foam Roller Textured",              "Sports & Fitness", 799, 4.4, 295),
    ("Badminton Racket Carbon Fibre",     "Sports & Fitness", 1899, 4.5, 140),
    ("Football Size 5 Synthetic",         "Sports & Fitness", 999, 4.3, 220),
    ("Swimming Goggles Anti-Fog UV",      "Sports & Fitness", 599, 4.4, 330),
    ("Cycling Helmet Ventilated",         "Sports & Fitness", 2299, 4.5, 72),
    ("Pull-Up Bar Door Frame",            "Sports & Fitness", 1599, 4.4, 185),
    ("Massage Gun Deep Tissue",           "Sports & Fitness", 5999, 4.6, 68),
    ("Protein Shaker Bottle 700ml",       "Sports & Fitness", 449, 4.3, 550),
    ("Ab Roller Wheel Non-Slip",          "Sports & Fitness", 599, 4.4, 440),
    ("Kettlebell Cast Iron 16kg",         "Sports & Fitness", 2199, 4.5, 90),

    # Beauty & Personal Care
    ("Vitamin C Face Serum 30ml",         "Beauty & Personal Care", 799, 4.5, 480),
    ("Hyaluronic Acid Moisturiser 50ml",  "Beauty & Personal Care", 999, 4.6, 310),
    ("Beard Grooming Kit 7pc",            "Beauty & Personal Care", 1499, 4.4, 125),
    ("Hair Dryer 2000W Ionic",            "Beauty & Personal Care", 2499, 4.5, 95),
    ("Electric Shaver Rechargeable",      "Beauty & Personal Care", 3499, 4.6, 60),
    ("Sunscreen SPF 50+ PA+++",           "Beauty & Personal Care", 499, 4.4, 580),
    ("Lip Balm Pack of 6 SPF",            "Beauty & Personal Care", 299, 4.3, 720),
    ("Charcoal Face Wash 100ml",          "Beauty & Personal Care", 349, 4.2, 640),
    ("Retinol Night Cream 50ml",          "Beauty & Personal Care", 1299, 4.5, 185),
    ("Perfume Eau de Toilette 100ml",     "Beauty & Personal Care", 1999, 4.6, 88),
    ("Makeup Brush Set 12pc",             "Beauty & Personal Care", 799, 4.4, 275),
    ("Biotin Tablets 60 count",           "Beauty & Personal Care", 649, 4.3, 395),
    ("Derma Roller 0.5mm",                "Beauty & Personal Care", 549, 4.2, 290),
    ("Hair Serum Keratin 100ml",          "Beauty & Personal Care", 699, 4.4, 350),
    ("Electric Toothbrush Sonic",         "Beauty & Personal Care", 1899, 4.6, 105),

    # Books & Stationery
    ("Python Crash Course 3rd Ed",        "Books & Stationery", 699, 4.8, 205),
    ("Atomic Habits by James Clear",      "Books & Stationery", 499, 4.9, 640),
    ("The Psychology of Money",           "Books & Stationery", 449, 4.8, 520),
    ("A4 Premium Sketchbook 200gsm",      "Books & Stationery", 349, 4.5, 180),
    ("Gel Pen Set 0.5mm 12 Colours",      "Books & Stationery", 199, 4.4, 870),
    ("Planner Undated Hardcover",         "Books & Stationery", 599, 4.6, 320),
    ("Sticky Notes 3x3 Neon Pack of 8",  "Books & Stationery", 149, 4.3, 1100),
    ("Highlighter Pens Set of 8",         "Books & Stationery", 249, 4.4, 760),
    ("Calligraphy Pen Set Beginner",      "Books & Stationery", 399, 4.5, 195),
    ("Scientific Calculator",            "Books & Stationery", 499, 4.6, 310),
    ("Watercolour Paint Set 36",          "Books & Stationery", 699, 4.5, 145),
    ("Mechanical Pencil 0.5mm Set of 3", "Books & Stationery", 299, 4.4, 480),
    ("Motivational Wall Calendar 2025",   "Books & Stationery", 199, 4.3, 560),
    ("Leather Bound Journal A5",          "Books & Stationery", 899, 4.7, 230),
    ("Index Cards Ruled Pack of 200",     "Books & Stationery", 149, 4.3, 680),

    # Toys & Games
    ("LEGO Classic Bricks 500pc",         "Toys & Games", 2999, 4.8, 88),
    ("Remote Control Car Off-Road",       "Toys & Games", 1999, 4.5, 115),
    ("Jigsaw Puzzle 1000pc Landscape",    "Toys & Games", 799, 4.6, 195),
    ("Board Game Monopoly Classic",       "Toys & Games", 1299, 4.7, 150),
    ("Soft Stuffed Teddy Bear 60cm",      "Toys & Games", 899, 4.6, 210),
    ("Action Figure Pack of 6",           "Toys & Games", 699, 4.4, 280),
    ("Science Kit Chemistry 30 Expts",    "Toys & Games", 1599, 4.7, 75),
    ("Play-Doh Set 20 Colours",           "Toys & Games", 999, 4.5, 185),
    ("Wooden Alphabet Puzzle Preschool",  "Toys & Games", 599, 4.6, 245),
    ("Card Game UNO Family Pack",         "Toys & Games", 449, 4.7, 420),
    ("Cricket Set Junior Bat + Ball",     "Toys & Games", 799, 4.5, 155),
    ("Kinetic Sand 1kg Set",              "Toys & Games", 699, 4.4, 165),
    ("Magnetic Drawing Board",            "Toys & Games", 499, 4.5, 300),
    ("Drone for Kids Mini Indoor",        "Toys & Games", 1499, 4.4, 62),
    ("Chess Set Handcrafted Wood",        "Toys & Games", 1199, 4.8, 90),

    # Grocery & Gourmet
    ("Organic Honey 500g Raw",            "Grocery & Gourmet", 499, 4.7, 540),
    ("Cold Pressed Coconut Oil 1L",       "Grocery & Gourmet", 399, 4.5, 480),
    ("Masala Tea Blend 200g Premium",     "Grocery & Gourmet", 299, 4.6, 720),
    ("Gluten-Free Oats 1kg",              "Grocery & Gourmet", 349, 4.5, 390),
    ("Dark Chocolate 85% Cacao 100g",     "Grocery & Gourmet", 249, 4.6, 660),
    ("Mixed Dry Fruits 500g Premium",     "Grocery & Gourmet", 899, 4.7, 285),
    ("Quinoa Organic 500g",               "Grocery & Gourmet", 449, 4.5, 210),
    ("Apple Cider Vinegar 500ml Raw",     "Grocery & Gourmet", 299, 4.6, 430),
    ("Chia Seeds 500g Organic",           "Grocery & Gourmet", 399, 4.5, 350),
    ("Instant Noodles Pack of 12",        "Grocery & Gourmet", 199, 4.2, 980),
    ("Protein Granola Bars Pack of 6",    "Grocery & Gourmet", 349, 4.4, 520),
    ("Green Tea Bags 100 count",          "Grocery & Gourmet", 299, 4.5, 650),
    ("Almond Butter 250g Natural",        "Grocery & Gourmet", 599, 4.6, 185),
    ("Himalayan Pink Salt 1kg",           "Grocery & Gourmet", 199, 4.4, 730),
    ("Flaxseed Powder 400g Organic",      "Grocery & Gourmet", 249, 4.5, 310),
]


def _sku(idx: int) -> str:
    return f"SKU-{idx+1000:04d}"


def _availability(stock: int) -> str:
    if stock > 200:  return "In Stock"
    if stock > 50:   return "In Stock"
    if stock > 10:   return "Low Stock"
    return "Out of Stock"


def build_catalog() -> list[dict]:
    random.seed(42)
    catalog = []
    for i, (name, category, price, rating, stock) in enumerate(_PRODUCT_SEEDS):
        brand = random.choice(BRANDS[category])
        promo = random.choice(PROMOTIONS)
        disc  = round(price * random.uniform(0.05, 0.30), -1)  # 5-30% off
        catalog.append({
            "sku":            _sku(i),
            "name":           name,
            "brand":          brand,
            "category":       category,
            "price":          price,
            "discounted_price": int(price - disc),
            "currency":       "INR",
            "rating":         rating,
            "review_count":   random.randint(12, 2400),
            "stock":          stock,
            "availability":   _availability(stock),
            "promotion":      promo,
            "return_policy":  RETURN_POLICIES[category],
            "description":    (
                f"{brand} {name} — a top-rated {category.lower()} product with a customer "
                f"rating of {rating}/5. Currently priced at ₹{price:,} "
                f"(discounted to ₹{int(price-disc):,}). "
                f"Stock status: {_availability(stock)}."
            ),
            "image_url":      f"https://via.placeholder.com/200?text={name[:15].replace(' ','+')}",
            "product_url":    f"https://shop.retailai.demo/product/{_sku(i).lower()}",
            "tags":           [category.lower(), brand.lower(), name.split()[0].lower()],
        })
    return catalog


PRODUCT_CATALOG: list[dict] = build_catalog()

# ── Synthetic customer query logs ────────────────────────────────────────────
SAMPLE_QUERIES = [
    "What's the price of the wireless headphones?",
    "Do you have any laptops under ₹60,000?",
    "What is your return policy for electronics?",
    "Is the Air Fryer in stock?",
    "Can I get a combo deal on sports equipment?",
    "How long does delivery take?",
    "Tell me about the Yoga Mat",
    "Which protein bars do you sell?",
    "Do you have any discounts on clothing?",
    "What's the warranty on the Robot Vacuum?",
    "I need a gift for a 5-year-old, what do you recommend?",
    "Show me all products under ₹500",
    "What's the difference between your headphones?",
    "Is the chess set handcrafted?",
    "Can I return an opened beauty product?",
]

# ── Analytics Seed Data ───────────────────────────────────────────────────────
ANALYTICS_DATA = {
    "daily_queries": [
        {"day": "Mon", "total": 1240, "resolved": 1102, "escalated": 138},
        {"day": "Tue", "total": 1385, "resolved": 1250, "escalated": 135},
        {"day": "Wed", "total": 1520, "resolved": 1388, "escalated": 132},
        {"day": "Thu", "total": 1190, "resolved": 1071, "escalated": 119},
        {"day": "Fri", "total": 1650, "resolved": 1518, "escalated": 132},
        {"day": "Sat", "total": 1820, "resolved": 1693, "escalated": 127},
        {"day": "Sun", "total": 1470, "resolved": 1352, "escalated": 118},
    ],
    "intent_distribution": [
        {"intent": "Product Info",    "count": 3842, "pct": 38},
        {"intent": "Price Query",     "count": 2516, "pct": 25},
        {"intent": "Availability",    "count": 1811, "pct": 18},
        {"intent": "Return Policy",   "count": 1007, "pct": 10},
        {"intent": "Recommendation",  "count": 604,  "pct": 6},
        {"intent": "Complaint",       "count": 302,  "pct": 3},
    ],
    "csat_trend": [
        {"month": "Jan", "score": 3.2},
        {"month": "Feb", "score": 3.4},
        {"month": "Mar", "score": 3.6},
        {"month": "Apr", "score": 3.9},
        {"month": "May", "score": 4.1},
        {"month": "Jun", "score": 4.3},
        {"month": "Jul", "score": 4.5},
    ],
    "resolution_rate":        92.4,
    "avg_response_time_sec":  1.8,
    "escalation_rate":        7.6,
    "queries_today":          1470,
    "agent_hours_saved_week": 312,
    "top_products_queried": [
        {"name": "Wireless Headphones",  "queries": 342},
        {"name": "Air Fryer 4L",         "queries": 288},
        {"name": "Yoga Mat",             "queries": 261},
        {"name": "Vitamin C Serum",      "queries": 234},
        {"name": "Laptop 15.6 i5",       "queries": 219},
    ],
}

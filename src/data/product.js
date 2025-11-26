const coffees = [
  {
    id: 1,
    name: "Ethiopian Yirgacheffe",
    description: "A bright, floral coffee with distinct notes of jasmine and lemon. Perfect for pour-over enthusiasts seeking clarity and elegance.",
    price: 22.00,
    image: "https://cdn.tasteatlas.com/images/products/9ccb0d94-90db-4ad0-843d-ca17bf304bbb.jpg?mw=670",
    roast: "Light",
    notes: ["Floral", "Citrus", "Tea-like"]
  },
  {
    id: 2,
    name: "Colombian Huila",
    description: "Balanced and smooth, featuring a caramel sweetness with a hint of nuttiness. A versatile daily drinker.",
    price: 19.50,
    image: "https://cdn.tasteatlas.com/images/products/8a9da209-f146-4f22-9d56-a2e1a5a6a5f5.jpeg?mw=670",
    roast: "Medium",
    notes: ["Caramel", "Nutty", "Smooth"]
  },
  {
    id: 3,
    name: "Sumatra Mandheling",
    description: "Full-bodied and earthy with a rich, syrupy texture. Notes of dark chocolate and dried herbs prevail.",
    price: 21.00,
    image: "https://picsum.photos/id/427/800/800",
    roast: "Dark",
    notes: ["Earthy", "Chocolate", "Spicy"]
  },
  {
    id: 4,
    name: "Guatemala Antigua",
    description: "Complex and spicy with a velvety body. Delivers a delightful punch of cocoa and smoke.",
    price: 23.00,
    image: "https://picsum.photos/id/428/800/800",
    roast: "Medium",
    notes: ["Cocoa", "Spicy", "Smoke"]
  },
  {
    id: 5,
    name: "Kenya AA",
    description: "Bold and juicy with a wine-like acidity. Bursts with flavors of black currant and grapefruit.",
    price: 24.50,
    image: "https://cdn.tasteatlas.com/images/products/fcdfe672-6eb9-4903-b1be-cced3203287a.jpg?mw=670",
    roast: "Light",
    notes: ["Berry", "Wine", "Juicy"]
  },
  {
    id: 6,
    name: "Espresso Blend No. 7",
    description: "Our signature house espresso. A meticulously crafted blend for a thick crema and a lingering sweet finish.",
    price: 20.00,
    image: "https://picsum.photos/id/430/800/800",
    roast: "Dark",
    notes: ["Bold", "Sweet", "Creamy"]
  },

  
  {
    id: 7,
    name: "Hacienda La Esmeralda",
    description: "World-renowned Panama Geisha known for its jasmine aroma, bergamot notes, and silky sweetness.",
    price: 65.00,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop",
    roast: "Light",
    notes: ["Jasmine", "Bergamot", "Sweet"]
  },
  {
    id: 8,
    name: "Ninety Plus Gesha Estates",
    description: "Ultra-premium Gesha coffee offering layered florals, tropical fruit tones, and a refined acidity.",
    price: 72.00,
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop",
    roast: "Light",
    notes: ["Floral", "Tropical", "Elegant"]
  },
  {
    id: 9,
    name: "Finca El Injerto",
    description: "A Guatemalan classic with a dense body and flavors of dark chocolate, cherry, and warm spices.",
    price: 40.00,
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80",
    roast: "Medium",
    notes: ["Chocolate", "Cherry", "Spicy"]
  },
  {
    id: 10,
    name: "Granja La Esperanza",
    description: "Famous for experimental varieties and vibrant fruit notes, creating a clean and lively cup.",
    price: 45.00,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
    roast: "Light",
    notes: ["Fruit", "Vibrant", "Clean"]
  },
  {
    id: 11,
    name: "Aida Batlle Selection",
    description: "A curated Salvadoran coffee bursting with tropical sweetness and silky balance.",
    price: 48.00,
    image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=80",
    roast: "Light",
    notes: ["Tropical", "Sweet", "Balanced"]
  },
  {
    id: 12,
    name: "Cohoma Coffee",
    description: "A speciality roast delivering smooth chocolate tones and a nutty finish.",
    price: 28.00,
    image: "https://images.unsplash.com/photo-1522992319-0365e5f11656?auto=format&fit=crop&w=800&q=80",
    roast: "Medium",
    notes: ["Chocolate", "Nutty", "Smooth"]
  },
  {
    id: 13,
    name: "Fazenda Primavera",
    description: "A Brazilian gem offering caramel sweetness with hints of stone fruit.",
    price: 26.00,
    image: "https://images.unsplash.com/photo-1610632380989-680fe40816c6?q=80&w=800&auto=format&fit=crop",
    roast: "Medium",
    notes: ["Caramel", "Stone Fruit", "Smooth"]
  },
  {
    id: 14,
    name: "Rwacof Rwanda",
    description: "A bright African coffee with citrus spark, red berry notes, and a tea-like body.",
    price: 30.00,
    image: "https://images.unsplash.com/photo-1459755486867-b55449bb39ff?q=80&w=800&auto=format&fit=crop",
    roast: "Light",
    notes: ["Citrus", "Berry", "Tea-like"]
  },
  {
    id: 15,
    name: "Akasa Coffee",
    description: "A balanced, sweet cup with chocolate undertones and a smooth finish.",
    price: 29.00,
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=800&auto=format&fit=crop",
    roast: "Medium",
    notes: ["Sweet", "Chocolate", "Smooth"]
  },
  {
    id: 16,
    name: "Bombay Island Coffee",
    description: "An aromatic Indian roast featuring spice-forward notes with deep nutty richness.",
    price: 18.00,
    image: "https://images.unsplash.com/photo-1621267860478-dbdd589372db?q=80&w=800&auto=format&fit=crop",
    roast: "Dark",
    notes: ["Spicy", "Nutty", "Rich"]
  },
  {
    id: 17,
    name: "Wahana Estate",
    description: "Indonesian single-estate coffee with earthy sweetness and a creamy body.",
    price: 27.00,
    image: "https://images.unsplash.com/photo-1518832553480-cd0e625ed3e6?q=80&w=800&auto=format&fit=crop",
    roast: "Dark",
    notes: ["Earthy", "Creamy", "Sweet"]
  },
  {
    id: 18,
    name: "Greenwell Farms Full City Roast",
    description: "A Hawaiian roast offering chocolate depth, nutty warmth, and a smooth finish.",
    price: 35.00,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
    roast: "Medium-Dark",
    notes: ["Chocolate", "Nutty", "Smooth"]
  },
  {
    id: 19,
    name: "Devans Arabica French Roast",
    description: "A bold Indian dark roast with smoky notes and a lingering richness.",
    price: 17.00,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop",
    roast: "Dark",
    notes: ["Smoky", "Bold", "Rich"]
  },
  {
    id: 20,
    name: "ELS Coffee Lampung",
    description: "A smooth Indonesian roast with caramel tones and a mild spicy edge.",
    price: 22.00,
    image: "https://images.unsplash.com/photo-1587080413959-06b859fb107d?q=80&w=800&auto=format&fit=crop",
    roast: "Medium",
    notes: ["Caramel", "Mild Spice", "Smooth"]
  }

];

export default coffees;

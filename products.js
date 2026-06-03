// Wellness Kenya Product Database
// This database is globally accessible to allow smooth local testing without server CORS constraints.

window.PRODUCTS = [
  {
    id: 1,
    name: "Vitamin C + Zinc",
    price: 1500,
    categories: ["Vitamins", "Immune Support"],
    rating: 4.8,
    reviews: 42,
    description: "A powerful combination of immune-boosting nutrients. Helps strengthen the body's natural defenses and supports energy metabolism.",
    benefits: [
      "Accelerates recovery from common colds and infections",
      "Promotes healthy collagen synthesis for glowing skin",
      "Combats cellular oxidative stress with strong antioxidants",
      "Enhances iron absorption from plant-based foods"
    ],
    usage: "Take 1 tablet daily with a large glass of water, preferably after a meal. Do not exceed the recommended daily dose.",
    ingredients: "Vitamin C (L-Ascorbic Acid) 1000mg, Zinc Sulfate 15mg, Cellulose, Stearic Acid, Magnesium Stearate.",
    inStock: true,
    imageColor: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)",
    icon: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="var(--color-primary-light)" opacity="0.2"/>
      <path d="M32 16V48M16 32H48" stroke="var(--color-primary)" stroke-width="4" stroke-linecap="round"/>
      <rect x="24" y="24" width="16" height="16" rx="2" fill="var(--color-secondary)" stroke="var(--color-secondary-dark)" stroke-width="2"/>
      <circle cx="32" cy="32" r="3" fill="white"/>
    </svg>`
  },
  {
    id: 2,
    name: "Moringa Powder",
    price: 800,
    categories: ["Herbal"],
    rating: 4.7,
    reviews: 35,
    description: "Rich in vitamins, minerals, and essential amino acids. Sourced directly from local organic farms in Kenya.",
    benefits: [
      "Provides a clean, natural boost to daily energy levels",
      "Loaded with anti-inflammatory compounds",
      "Helps regulate and support healthy blood sugar levels",
      "Aids in post-workout cellular recovery and muscle repair"
    ],
    usage: "Mix 1 teaspoon of Moringa powder into smoothies, teas, porridge, juices, or warm water. Best consumed in the morning.",
    ingredients: "100% Pure, Organic Moringa Oleifera leaf powder. Free from preservatives, additives, or fillers.",
    inStock: true,
    imageColor: "linear-gradient(135deg, #96e6a1 0%, #d4fc79 100%)",
    icon: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="var(--color-primary-light)" opacity="0.2"/>
      <path d="M32 12C25 24 23 34 32 50C41 34 39 24 32 12Z" fill="var(--color-primary)" opacity="0.7"/>
      <path d="M22 28C28 28 32 34 32 42C32 34 36 28 42 28C36 28 32 24 32 18C32 24 28 28 22 28Z" fill="var(--color-secondary)"/>
    </svg>`
  },
  {
    id: 3,
    name: "Aloe Vera Gel",
    price: 1200,
    categories: ["Herbal"],
    rating: 4.6,
    reviews: 28,
    description: "Pure soothing gel for intensive skin hydration and recovery. Cold-extracted from fresh Kenyan aloe leaves.",
    benefits: [
      "Intensely hydrates skin without leaving a greasy residue",
      "Instantly cools and relieves sunburns and insect bites",
      "Helps soothe and calm dry, irritated, or acne-prone skin",
      "Can be used as a light, nourishing hair mask or styling gel"
    ],
    usage: "Apply generously to clean skin as needed. Gently massage in circular motions until completely absorbed.",
    ingredients: "Organic Aloe Barbadensis Leaf Juice (98%), Carbomer, Tocopheryl Acetate (Vitamin E), Potassium Sorbate, Sodium Benzoate.",
    inStock: true,
    imageColor: "linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)",
    icon: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="var(--color-primary-light)" opacity="0.2"/>
      <path d="M20 46C20 46 22 24 32 14C42 24 44 46 32 52C26.5 49 20 46 20 46Z" fill="var(--color-secondary)" opacity="0.6"/>
      <path d="M26 44C26 44 27.5 28 32 20C36.5 28 38 44 32 48.5C29 46.5 26 44 26 44Z" fill="var(--color-primary)"/>
    </svg>`
  },
  {
    id: 4,
    name: "Turmeric & Ginger Tea",
    price: 600,
    categories: ["Herbal", "Immune Support"],
    rating: 4.9,
    reviews: 51,
    description: "A warm, earthy blend of organic Kenyan turmeric and spicy ginger root. Enhances digestive ease and supports daily immunity.",
    benefits: [
      "Provides relief from joint stiffness and muscle soreness",
      "Soothes indigestion, bloating, and minor stomach discomforts",
      "Warms the body and triggers immune defense responses",
      "Contains black pepper extract to maximize curcumin absorption"
    ],
    usage: "Steep one bag or 1 teaspoon of the loose herbal tea in boiling water for 5 to 7 minutes. Delicious with a dash of honey and lemon.",
    ingredients: "Organic Turmeric Root (Curcuma longa), Organic Ginger Root (Zingiber officinale), Black Pepper (Piper nigrum).",
    inStock: true,
    imageColor: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)",
    icon: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="var(--color-primary-light)" opacity="0.2"/>
      <path d="M16 22H42V38C42 45 36 50 29 50H29C22 50 16 45 16 38V22Z" fill="var(--color-secondary)" stroke="var(--color-secondary-dark)" stroke-width="3"/>
      <path d="M42 26H48C51 26 53 28 53 31V33C53 36 51 38 48 38H42" stroke="var(--color-secondary-dark)" stroke-width="3"/>
      <path d="M24 10V16M32 8V16M40 10V16" stroke="var(--color-primary)" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 5,
    name: "Omega-3 Fish Oil",
    price: 2500,
    categories: ["Vitamins"],
    rating: 4.7,
    reviews: 39,
    description: "Premium quality, molecularly distilled wild-caught fish oil. Highly concentrated in life-essential EPA and DHA fatty acids.",
    benefits: [
      "Supports healthy cardiovascular function and blood pressure levels",
      "Enhances mental clarity, memory retention, and brain health",
      "Reduces chronic inflammatory markers in joints and ligaments",
      "Promotes optimal eye lubrication and retinal health"
    ],
    usage: "Take 2 softgels daily together with a meal, or as directed by a healthcare professional.",
    ingredients: "Concentrated Fish Oil 2000mg (providing Eicosapentaenoic Acid [EPA] 360mg, Docosahexaenoic Acid [DHA] 240mg), Gelatin, Purified Water, Tocopherols.",
    inStock: true,
    imageColor: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)",
    icon: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="var(--color-primary-light)" opacity="0.2"/>
      <path d="M14 32C20 22 36 22 50 32C36 42 20 42 14 32Z" fill="var(--color-secondary)" opacity="0.7"/>
      <circle cx="40" cy="32" r="3" fill="var(--color-primary)"/>
      <path d="M46 32C46 32 50 28 52 26M46 32C46 32 50 36 52 38" stroke="var(--color-primary)" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 6,
    name: "Probiotics Capsules",
    price: 1800,
    categories: ["Vitamins", "Immune Support"],
    rating: 4.8,
    reviews: 31,
    description: "A professional strength daily probiotic supplement. Features 10 billion CFU across clinically-validated bacterial strains.",
    benefits: [
      "Helps restore natural microflora balance in the digestive tract",
      "Significantly reduces bloating, discomfort, and symptoms of IBS",
      "Strengthens intestinal barrier function to boost immune defenses",
      "Supports synthesis of vital B vitamins and digestive enzymes"
    ],
    usage: "Take 1 capsule daily in the morning on an empty stomach or with a light breakfast.",
    ingredients: "Lactobacillus acidophilus, Bifidobacterium lactis, Lactobacillus rhamnosus (10 Billion CFU total), Fructooligosaccharides (FOS Prebiotic), Vegetable Capsule.",
    inStock: true,
    imageColor: "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)",
    icon: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="var(--color-primary-light)" opacity="0.2"/>
      <rect x="22" y="16" width="20" height="32" rx="10" stroke="var(--color-primary)" stroke-width="4"/>
      <path d="M22 32H42" stroke="var(--color-primary)" stroke-width="2"/>
      <circle cx="28" cy="24" r="2" fill="var(--color-secondary)"/>
      <circle cx="34" cy="26" r="1.5" fill="var(--color-secondary)"/>
      <circle cx="30" cy="38" r="2" fill="var(--color-primary)"/>
      <circle cx="36" cy="40" r="1.5" fill="var(--color-primary)"/>
    </svg>`
  },
  {
    id: 7,
    name: "Apple Cider Vinegar",
    price: 900,
    categories: ["Herbal", "Immune Support"],
    rating: 4.5,
    reviews: 44,
    description: "Raw, organic, unfiltered apple cider vinegar. Naturally fermented with the vital bacterial strand known as 'The Mother'.",
    benefits: [
      "Promotes a healthy stomach pH and aids acid reflux relief",
      "Suppresses cravings and supports dietary weight management",
      "Assists in clearing toxins and balancing blood insulin curves",
      "Acts as a natural antibacterial cleanser and hair rinse"
    ],
    usage: "Mix 1 to 2 tablespoons in a large glass of warm water or herbal tea. Sip before heavy meals. Never drink completely undiluted.",
    ingredients: "Organic Apples, Purified Water. Standardized to a acidity level of 5% with rich sediment of 'The Mother'.",
    inStock: true,
    imageColor: "linear-gradient(135deg, #fed6e3 0%, #a8edea 100%)",
    icon: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="var(--color-primary-light)" opacity="0.2"/>
      <path d="M24 22C24 20 28 14 32 14C36 14 40 20 40 22C40 22.5 39 48 37 52H27C25 48 24 22.5 24 22Z" fill="var(--color-secondary)" stroke="var(--color-secondary-dark)" stroke-width="3"/>
      <path d="M32 14V8C32 8 36 6 38 8" stroke="var(--color-primary)" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="32" cy="32" r="4" fill="var(--color-primary)"/>
    </svg>`
  },
  {
    id: 8,
    name: "Chia Seeds",
    price: 700,
    categories: ["Herbal"],
    rating: 4.8,
    reviews: 22,
    description: "Nutrient-dense organic chia seeds. High in fiber, complete plant protein, and healthy Omega-3 fats.",
    benefits: [
      "Forms a soothing gel that promotes digestive flow and satiety",
      "Supports stable, sustained energy release throughout the day",
      "High concentration of plant-based Alpha-Linolenic Acid (ALA)",
      "Highly versatile addition to foods without affecting flavor profiles"
    ],
    usage: "Soak 1 to 2 tablespoons of chia seeds in water, juice, or milk for 10-15 minutes until gelled. Stir into oatmeal or smoothies.",
    ingredients: "100% Raw, Organic Salvia Hispanica (Chia) Seeds. High purity selection, gluten-free.",
    inStock: true,
    imageColor: "linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)",
    icon: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="var(--color-primary-light)" opacity="0.2"/>
      <circle cx="24" cy="20" r="1.5" fill="var(--color-primary)"/>
      <circle cx="32" cy="18" r="2" fill="var(--color-secondary)"/>
      <circle cx="40" cy="22" r="1" fill="var(--color-primary)"/>
      <circle cx="20" cy="32" r="2" fill="var(--color-secondary)"/>
      <circle cx="28" cy="30" r="1.5" fill="var(--color-primary)"/>
      <circle cx="36" cy="28" r="2" fill="var(--color-primary)"/>
      <circle cx="44" cy="34" r="1.5" fill="var(--color-secondary)"/>
      <circle cx="24" cy="42" r="2" fill="var(--color-primary)"/>
      <circle cx="32" cy="40" r="1.5" fill="var(--color-secondary)"/>
      <circle cx="40" cy="44" r="2" fill="var(--color-primary)"/>
    </svg>`
  },
  {
    id: 9,
    name: "Lavender Essential Oil",
    price: 1400,
    categories: ["Herbal"],
    rating: 4.9,
    reviews: 58,
    description: "100% pure, therapeutic-grade lavender essential oil. Distilled from fresh flowers to promote deep relaxation and ease stress.",
    benefits: [
      "Promotes calm and relaxation, reducing anxiety and muscle tension",
      "Helps establish a deeper, more peaceful sleep cycle when diffused",
      "Soothes minor skin irritations, insect bites, and dry patches",
      "Fills the room with a clean, soothing, herbaceous floral scent"
    ],
    usage: "Add 3-5 drops to a room diffuser. For topical application, dilute 2-3 drops in a carrier oil (such as Jojoba, Almond, or Coconut oil).",
    ingredients: "100% Pure, Steam-Distilled Lavender (Lavandula Angustifolia) Essential Oil. No synthetic compounds or fillers.",
    inStock: true,
    imageColor: "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)",
    icon: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" fill="var(--color-primary-light)" opacity="0.2"/>
      <path d="M32 48V16M32 16C32 16 35 12 38 12C41 12 41 16 38 18C35 20 32 24 32 24M32 16C32 16 29 12 26 12C23 12 23 16 26 18C29 20 32 24 32 24" stroke="var(--color-primary)" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M32 30C32 30 36 27 39 27C42 27 42 31 39 33C36 35 32 38 32 38M32 30C32 30 28 27 25 27C22 27 22 31 25 33C28 35 32 38 32 38" stroke="var(--color-secondary)" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
  }
];

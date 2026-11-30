import React, { useState, useMemo } from 'react';
import {
  Search, ShoppingBag, Heart, User, Menu, X, Star, ChevronRight,
  Check, Sparkles, ShieldCheck, Truck, Award, MapPin, Phone, Mail,
  Instagram, Facebook, ArrowRight, Filter, SlidersHorizontal, Trash2,
  Plus, Minus, CreditCard, Smartphone, Banknote, MessageCircle, Eye
} from 'lucide-react';

const PRODUCTS = [
  // LAMPSHADES
  {
    id: 'ls-1',
    name: 'Gulab Bagh Hand-Blocked Table Lampshade',
    category: 'Lampshades',
    subCategory: 'Table Lampshades',
    price: 2450,
    originalPrice: 2950,
    rating: 4.9,
    reviews: 84,
    color: 'Terracotta',
    colorHex: '#C2593F',
    badge: 'Bestseller',
    isNew: false,
    sizes: ['12" Drum', '14" Drum', '16" Empire'],
    colors: [
      { name: 'Terracotta', hex: '#C2593F' },
      { name: 'Muted Rose', hex: '#D99B94' },
      { name: 'Ivory Gold', hex: '#E6D5B8' }
    ],
    image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80',
    description: 'Hand-stamped by master chhipa artisans in Sanganer using carved teakwood blocks and natural madder root dye on pure mulmul cotton lined with warm parchment.',
    details: ['100% Handspun Mulmul Cotton', 'Natural Alizarin & Madder Dyes', 'Fits standard E27 & B22 holders', 'Handcrafted in Sanganer, Jaipur']
  },
  {
    id: 'ls-2',
    name: 'Neel Kamal Hanging Lantern Lampshade',
    category: 'Lampshades',
    subCategory: 'Hanging Lampshades',
    price: 3200,
    originalPrice: 3800,
    rating: 4.8,
    reviews: 62,
    color: 'Sage Green',
    colorHex: '#7D8B74',
    badge: 'Artisan Pick',
    isNew: true,
    sizes: ['14" Pendant', '18" Statement'],
    colors: [
      { name: 'Sage Green', hex: '#7D8B74' },
      { name: 'Indigo Mist', hex: '#4A607A' }
    ],
    image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=900&q=80',
    description: 'An airy suspended pendant shade featuring delicate lotus motifs printed on translucent Kota Doria fabric, casting warm botanical shadows across dining spaces.',
    details: ['Translucent Kota Doria Weave', 'Includes brass ceiling canopy & 1m braided cord', 'Pomegranate rind & indigo natural pigments', 'Lightweight powder-coated brass frame']
  },
  {
    id: 'ls-3',
    name: 'Champa Bel Floral Printed Lampshade',
    category: 'Lampshades',
    subCategory: 'Floral Printed Lampshades',
    price: 2150,
    originalPrice: 2500,
    rating: 4.7,
    reviews: 49,
    color: 'Muted Pink',
    colorHex: '#D99B94',
    badge: 'New Arrival',
    isNew: true,
    sizes: ['10" Bedside', '12" Drum', '14" Drum'],
    colors: [
      { name: 'Muted Pink', hex: '#D99B94' },
      { name: 'Warm Ivory', hex: '#F3ECE0' }
    ],
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80',
    description: 'Inspired by royal Mughal miniature gardens, trailing vines of wild champa blossoms dance across soft unbleached cotton in dusty rose and olive tones.',
    details: ['5-block intricate registration', 'Diffuses soft amber ambient glow', 'Wipe gently with dry soft cloth', 'Made to order in 3–5 days']
  },
  {
    id: 'ls-4',
    name: 'Jaipuri Buta Traditional Sanganeri Shade',
    category: 'Lampshades',
    subCategory: 'Traditional Sanganeri Printed Lampshades',
    price: 2690,
    originalPrice: 3100,
    rating: 5.0,
    reviews: 112,
    color: 'Ivory & Rust',
    colorHex: '#B85D43',
    badge: 'Heritage Classic',
    isNew: false,
    sizes: ['12" Drum', '15" Tapered'],
    colors: [
      { name: 'Ivory & Rust', hex: '#B85D43' },
      { name: 'Saffron Ochre', hex: '#D49A42' }
    ],
    image: 'https://images.unsplash.com/photo-1517991104123-1d56a6e81ed9?auto=format&fit=crop&w=900&q=80',
    description: 'Signature fine-line Sanganeri butis on a luminous ivory ground. The ultra-fine black syahi outlines showcase three generations of block-carving mastery.',
    details: ['Traditional Syahi (iron-jaggery) black outline', 'Sun-bleached on Sanganer riverbanks', 'Heat-resistant inner lining', 'Brass spider fitter']
  },
  {
    id: 'ls-5',
    name: 'Mehrangarh Scalloped Designer Lampshade',
    category: 'Lampshades',
    subCategory: 'Designer Lampshades',
    price: 3850,
    originalPrice: 4400,
    rating: 4.9,
    reviews: 37,
    color: 'Terracotta',
    colorHex: '#C2593F',
    badge: 'Limited Edition',
    isNew: true,
    sizes: ['14" Scallop', '16" Scallop'],
    colors: [
      { name: 'Terracotta', hex: '#C2593F' },
      { name: 'Sandstone Beige', hex: '#D8C7B0' }
    ],
    image: 'https://images.unsplash.com/photo-1534105615256-13940a56ff44?auto=format&fit=crop&w=900&q=80',
    description: 'Architectural scalloped silhouette finished with hand-braided cotton trim and dual-sided Sanganeri floral block prints that look striking both lit and unlit.',
    details: ['Hand-welded scalloped brass frame', 'Double-sided block printed fabric', 'Hand-finished cotton piping', 'Statement piece for living rooms']
  },
  {
    id: 'ls-6',
    name: 'Kesar Bagh Pleated Empire Lampshade',
    category: 'Lampshades',
    subCategory: 'Designer Lampshades',
    price: 3450,
    originalPrice: 3990,
    rating: 4.8,
    reviews: 41,
    color: 'Ochre Gold',
    colorHex: '#C99649',
    badge: 'Bestseller',
    isNew: false,
    sizes: ['12" Pleated', '16" Pleated'],
    colors: [
      { name: 'Ochre Gold', hex: '#C99649' },
      { name: 'Muted Pink', hex: '#D99B94' }
    ],
    image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=900&q=80',
    description: 'Hand-gathered knife pleats in lightweight Sanganeri printed chanderi silk-cotton, creating rich textural depth and warm golden illumination.',
    details: ['Chanderi Silk-Cotton blend', 'Hand-stitched knife pleats', 'Natural turmeric & marigold dye', 'Fits table & floor lamp bases']
  },

  // HOME DECOR
  {
    id: 'hd-1',
    name: 'Amaltas Hand Block Printed King Bedsheet Set',
    category: 'Home Decor',
    subCategory: 'Hand Block Printed Bedsheets',
    price: 3650,
    originalPrice: 4200,
    rating: 4.9,
    reviews: 148,
    color: 'Ivory & Terracotta',
    colorHex: '#C2593F',
    badge: 'Bestseller',
    isNew: false,
    sizes: ['Queen (90x108 in)', 'King (108x108 in)'],
    colors: [
      { name: 'Ivory & Terracotta', hex: '#C2593F' },
      { name: 'Sage & Ivory', hex: '#7D8B74' }
    ],
    image: 'https://images.unsplash.com/photo-1616627547584-bf28cee262db?auto=format&fit=crop&w=900&q=80',
    description: 'Breathable 220 TC pure cambric cotton bedsheet hand-stamped with intricate Sanganeri lotus trellis motifs, paired with two matching flanged pillow covers.',
    details: ['Includes 1 Bedsheet + 2 Pillow Covers', '220 Thread Count Pure Cambric Cotton', 'Pre-washed & colorfast AZO-free dyes', 'Gets softer with every wash']
  },
  {
    id: 'hd-2',
    name: 'Zardozi Border Sanganeri Table Cover',
    category: 'Home Decor',
    subCategory: 'Table Covers',
    price: 1890,
    originalPrice: 2250,
    rating: 4.8,
    reviews: 56,
    color: 'Sand Beige',
    colorHex: '#D8C7B0',
    badge: 'Festive Edit',
    isNew: true,
    sizes: ['4 Seater (60x60 in)', '6 Seater (60x90 in)', '8 Seater (60x108 in)'],
    colors: [
      { name: 'Sand Beige', hex: '#D8C7B0' },
      { name: 'Terracotta', hex: '#C2593F' }
    ],
    image: 'https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=900&q=80',
    description: 'Elevate everyday dining with this hand-printed cotton slub tablecloth framed by traditional Sanganeri jaal borders and mitered corners.',
    details: ['Heavyweight 100% Cotton Slub', 'Hand-block printed border & center motif', 'Machine washable on gentle cycle', 'Ideal for festive hosting']
  },
  {
    id: 'hd-3',
    name: 'Malmal Mul-Mul Reversible Summer Dohar',
    category: 'Home Decor',
    subCategory: 'Dohars',
    price: 2950,
    originalPrice: 3500,
    rating: 5.0,
    reviews: 93,
    color: 'Muted Pink',
    colorHex: '#D99B94',
    badge: 'Customer Favorite',
    isNew: false,
    sizes: ['Single (60x90 in)', 'Double (90x108 in)'],
    colors: [
      { name: 'Muted Pink', hex: '#D99B94' },
      { name: 'Sage Green', hex: '#7D8B74' }
    ],
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=900&q=80',
    description: 'Three feather-light layers of hand-block printed Sanganeri mulmul with a soft cotton flannel core—engineered for all-season AC comfort.',
    details: ['3-Layer Pure Mulmul Cotton', 'Reversible dual-print design', 'Hand-stitched contrast piping', 'Ultra-breathable & lightweight']
  },
  {
    id: 'hd-4',
    name: 'Bagh-e-Firdaus Cushion Cover Set of 5',
    category: 'Home Decor',
    subCategory: 'Cushion Covers',
    price: 1650,
    originalPrice: 2100,
    rating: 4.8,
    reviews: 127,
    color: 'Terracotta & Sage',
    colorHex: '#C2593F',
    badge: 'Bestseller',
    isNew: false,
    sizes: ['16x16 inches', '18x18 inches', '20x20 inches'],
    colors: [
      { name: 'Terracotta & Sage', hex: '#C2593F' },
      { name: 'Rose & Ivory', hex: '#D99B94' }
    ],
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=900&q=80',
    description: 'A curated mix-and-match set of five hand-blocked cushion covers combining bold floral butas, geometric stripes, and delicate jaal prints.',
    details: ['Set of 5 coordinated covers', 'Concealed brass zipper closure', 'Thick 100% cotton canvas duck', 'Fillers not included']
  },
  {
    id: 'hd-5',
    name: 'Sanganer Market Quilted Cotton Tote Bag',
    category: 'Home Decor',
    subCategory: 'Tote Bags',
    price: 980,
    originalPrice: 1250,
    rating: 4.9,
    reviews: 76,
    color: 'Terracotta',
    colorHex: '#C2593F',
    badge: 'Everyday Essential',
    isNew: true,
    sizes: ['Standard (16x14x5 in)'],
    colors: [
      { name: 'Terracotta', hex: '#C2593F' },
      { name: 'Sage Green', hex: '#7D8B74' }
    ],
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80',
    description: 'Sturdy hand-quilted everyday tote featuring Sanganeri poppy prints, reinforced shoulder straps, and an inner zip pocket for essentials.',
    details: ['Hand-quilted 100% cotton', 'Fits 15-inch laptop comfortably', 'Inner zip pocket + magnetic snap', 'Ethically stitched by women artisans']
  },
  {
    id: 'hd-6',
    name: 'Rani Bagh Structured Kantha Handbag',
    category: 'Home Decor',
    subCategory: 'Handbags',
    price: 1750,
    originalPrice: 2150,
    rating: 4.7,
    reviews: 34,
    color: 'Muted Pink',
    colorHex: '#D99B94',
    badge: 'New Arrival',
    isNew: true,
    sizes: ['Medium Satchel'],
    colors: [
      { name: 'Muted Pink', hex: '#D99B94' },
      { name: 'Ochre Gold', hex: '#C99649' }
    ],
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
    description: 'Crafted from heavy Sanganeri block-printed canvas accented with fine running kantha stitches and vegan tan leather handles.',
    details: ['Hand-kantha quilted texture', 'Vegan saddle-tan handles', 'Brass hardware & cotton lining', 'Handcrafted in Jaipur']
  },
  {
    id: 'hd-7',
    name: 'Artisan Yardage: Sanganeri Mulmul Running Fabric',
    category: 'Home Decor',
    subCategory: 'Fabric',
    price: 480,
    originalPrice: 600,
    rating: 4.9,
    reviews: 68,
    color: 'Ivory & Sage',
    colorHex: '#7D8B74',
    badge: 'Per Meter',
    isNew: false,
    sizes: ['1 Meter (44" width)', '3 Meters', '5 Meters'],
    colors: [
      { name: 'Ivory & Sage', hex: '#7D8B74' },
      { name: 'Ivory & Terracotta', hex: '#C2593F' }
    ],
    image: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=900&q=80',
    description: 'Unstitched hand-block printed pure cotton fabric for bespoke curtains, upholstery, lampshades, or heirloom apparel.',
    details: ['Width: 44 inches (112 cm)', '100% Natural Cotton Cambric', 'Cut continuously as per order', 'Natural pigment block print']
  },
  {
    id: 'hd-8',
    name: 'Jaipuri Razai Hand-Carded Cotton Quilt',
    category: 'Home Decor',
    subCategory: 'Quilts',
    price: 4850,
    originalPrice: 5600,
    rating: 5.0,
    reviews: 109,
    color: 'Terracotta & Ivory',
    colorHex: '#C2593F',
    badge: 'Winter Heirloom',
    isNew: false,
    sizes: ['Single (60x90 in)', 'Double (90x108 in)'],
    colors: [
      { name: 'Terracotta & Ivory', hex: '#C2593F' },
      { name: 'Muted Pink & Gold', hex: '#D99B94' }
    ],
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80',
    description: 'Authentic feather-light Jaipuri Razai filled with 100% pure hand-carded desi cotton and hand-tacked by master quilters (tagai).',
    details: ['Pure hand-carded cotton filling', 'Feather-light warmth (~1.4 kg)', 'Hand-tacked tagai craftsmanship', 'Dry clean recommended']
  },
  {
    id: 'hd-9',
    name: 'Lotus Table Runner & Brass Tealight Trio',
    category: 'Home Decor',
    subCategory: 'Decorative Home Accessories',
    price: 1590,
    originalPrice: 1950,
    rating: 4.8,
    reviews: 45,
    color: 'Warm Beige',
    colorHex: '#D8C7B0',
    badge: 'Gift Boxed',
    isNew: true,
    sizes: ['14x72 in Runner + 3 Holders'],
    colors: [
      { name: 'Warm Beige', hex: '#D8C7B0' },
      { name: 'Terracotta', hex: '#C2593F' }
    ],
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80',
    description: 'A gift-ready festive ensemble pairing a tasseled Sanganeri block-printed table runner with three hand-beaten Moradabad brass votives.',
    details: ['Includes 1 Tasseled Runner + 3 Brass Votives', 'Hand-knotted cotton tassels', 'Packed in reusable block-print pouch', 'Ideal housewarming gift']
  }
];

const REVIEWS = [
  {
    id: 1,
    name: 'Ananya Deshmukh',
    city: 'Mumbai',
    product: 'Gulab Bagh Hand-Blocked Table Lampshade',
    rating: 5,
    text: 'The moment we switched on the lamp, our entire living room transformed into a warm, serene sanctuary. You can actually see the subtle hand-stamped variations in the block print—true craftsmanship!'
  },
  {
    id: 2,
    name: 'Vikramaditya Rathore',
    city: 'Bengaluru',
    product: 'Jaipuri Razai Hand-Carded Cotton Quilt',
    rating: 5,
    text: 'I grew up in Rajasthan and have been searching for an authentic, airy Sanganeri razai for years. Sanganer & Loom nailed the mulmul softness and natural madder colors. Worth every rupee.'
  },
  {
    id: 3,
    name: 'Meera Krishnan',
    city: 'New Delhi',
    product: 'Amaltas Hand Block Printed King Bedsheet Set',
    rating: 5,
    text: 'Zero chemical smell, earthy terracotta hues that look straight out of an architectural magazine, and super prompt delivery with UPI payment. Already ordering the cushion covers next.'
  }
];

const INSTAGRAM_POSTS = [
  { id: 1, img: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=600&q=80', caption: 'Evening glow through hand-blocked mulmul in Jaipur.' },
  { id: 2, img: 'https://images.unsplash.com/photo-1616627547584-bf28cee262db?auto=format&fit=crop&w=600&q=80', caption: 'Fresh off the printing tables in Sanganer.' },
  { id: 3, img: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=600&q=80', caption: 'Earthy terracotta & sage layers for slow mornings.' },
  { id: 4, img: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=600&q=80', caption: 'Carved teakwood blocks dipped in natural madder dye.' },
  { id: 5, img: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=600&q=80', caption: 'Kota Doria pendant shades catching golden hour.' },
  { id: 6, img: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=600&q=80', caption: 'Three-layer mulmul dohars drying under the desert sun.' }
];

const SanganeriMotifDivider = () => (
  <div className="flex items-center justify-center gap-3 my-4 opacity-70">
    <span className="h-[1px] w-12 bg-[#C2593F]/40"></span>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#C2593F]">
      <path d="M12 2C13.5 6 16 8.5 20 10C16 11.5 13.5 14 12 18C10.5 14 8 11.5 4 10C8 8.5 10.5 6 12 2Z" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="12" cy="10" r="2" fill="currentColor" />
      <path d="M12 19V22M9 21H15" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
    <span className="h-[1px] w-12 bg-[#C2593F]/40"></span>
  </div>
);

export default function App() {
  const [activePage, setActivePage] = useState('home'); // 'home' | 'lampshades' | 'decor' | 'about'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Collection filters
  const [selectedSubCategory, setSelectedSubCategory] = useState('All');
  const [selectedColor, setSelectedColor] = useState('All');
  const [maxPrice, setMaxPrice] = useState(6000);
  const [sortBy, setSortBy] = useState('featured');

  // E-commerce states
  const [cart, setCart] = useState([
    {
      ...PRODUCTS[0],
      selectedSize: '14" Drum',
      selectedColor: 'Terracotta',
      qty: 1
    }
  ]);
  const [wishlist, setWishlist] = useState(['ls-2', 'hd-1']);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modalSize, setModalSize] = useState('');
  const [modalColor, setModalColor] = useState('');
  const [modalQty, setModalQty] = useState(1);

  // Auth & Checkout states
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register'
  const [user, setUser] = useState(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(null);
  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);

  // Interactive feedback
  const [toast, setToast] = useState(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const navigateTo = (page, subCat = 'All') => {
    setActivePage(page);
    setSelectedSubCategory(subCat);
    setSelectedColor('All');
    setMaxPrice(6000);
    setSortBy('featured');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProductModal = (product) => {
    setSelectedProduct(product);
    setModalSize(product.sizes[0]);
    setModalColor(product.colors[0].name);
    setModalQty(1);
  };

  const addToCart = (product, size = product.sizes[0], color = product.colors[0].name, qty = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.id === product.id && item.selectedSize === size && item.selectedColor === color
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx].qty += qty;
        return updated;
      }
      return [...prev, { ...product, selectedSize: size, selectedColor: color, qty }];
    });
    showToast(`Added "${product.name}" to your bag`);
  };

  const updateCartQty = (index, delta) => {
    setCart((prev) => {
      const updated = [...prev];
      const newQty = updated[index].qty + delta;
      if (newQty <= 0) {
        updated.splice(index, 1);
      } else {
        updated[index].qty = newQty;
      }
      return updated;
    });
  };

  const toggleWishlist = (productId, productName) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from wishlist');
        return prev.filter((id) => id !== productId);
      } else {
        showToast(`Saved "${productName}" to wishlist`);
        return [...prev, productId];
      }
    });
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discountAmount = discountApplied ? Math.round(cartSubtotal * 0.1) : 0;
  const shippingFee = cartSubtotal - discountAmount >= 1999 || cartSubtotal === 0 ? 0 : 149;
  const cartTotal = cartSubtotal - discountAmount + shippingFee;

  const formatINR = (num) => `₹${num.toLocaleString('en-IN')}`;

  // Filtered products for collection pages
  const filteredProducts = useMemo(() => {
    const targetCategory = activePage === 'lampshades' ? 'Lampshades' : 'Home Decor';
    let list = PRODUCTS.filter((p) => p.category === targetCategory);

    if (selectedSubCategory !== 'All') {
      list = list.filter((p) => p.subCategory === selectedSubCategory);
    }
    if (selectedColor !== 'All') {
      list = list.filter((p) => p.color.toLowerCase().includes(selectedColor.toLowerCase()));
    }
    list = list.filter((p) => p.price <= maxPrice);

    if (sortBy === 'price-low') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);

    return list;
  }, [activePage, selectedSubCategory, selectedColor, maxPrice, sortBy]);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subCategory.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const orderId = `SL-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderPlaced({
      id: orderId,
      customer: formData.get('fullName'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      address: `${formData.get('address')}, ${formData.get('city')}, ${formData.get('state')} - ${formData.get('pincode')}`,
      paymentMethod:
        paymentMethod === 'upi'
          ? `UPI (${upiId || 'Verified Handle'})`
          : paymentMethod === 'card'
          ? 'Credit / Debit Card'
          : 'Cash on Delivery (COD)',
      items: [...cart],
      subtotal: cartSubtotal,
      discount: discountAmount,
      shipping: shippingFee,
      total: cartTotal,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    });
    setCart([]);
    setDiscountApplied(false);
    setPromoCode('');
  };

  // Reusable Product Card
  const ProductCard = ({ product }) => {
    const isWishlisted = wishlist.includes(product.id);
    return (
      <div className="group bg-white rounded-2xl border border-[#E8DFD3] overflow-hidden transition-all duration-300 hover:shadow-[0_18px_40px_-15px_rgba(44,37,35,0.12)] hover:-translate-y-1 flex flex-col">
        <div className="relative aspect-[4/5] overflow-hidden bg-[#F7F3EB]">
          <img
            src={product.image}
            alt={product.name}
            onClick={() => openProductModal(product)}
            className="w-full h-full object-cover object-center cursor-pointer transition-transform duration-700 group-hover:scale-105"
          />
          {product.badge && (
            <span className="absolute top-3.5 left-3.5 bg-[#FDFBF7]/95 backdrop-blur-sm text-[#2C2523] text-[11px] uppercase tracking-[0.12em] font-semibold px-3 py-1 rounded-full border border-[#E8DFD3]">
              {product.badge}
            </span>
          )}
          <button
            onClick={() => toggleWishlist(product.id, product.name)}
            aria-label="Toggle Wishlist"
            className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#FDFBF7]/90 backdrop-blur-sm flex items-center justify-center text-[#2C2523] hover:bg-white transition shadow-sm"
          >
            <Heart
              size={17}
              className={isWishlisted ? 'fill-[#C2593F] text-[#C2593F]' : 'text-[#2C2523]'}
            />
          </button>
          <button
            onClick={() => openProductModal(product)}
            className="absolute bottom-3 left-3 right-3 py-2.5 bg-[#2C2523]/90 backdrop-blur-sm text-[#FDFBF7] text-xs uppercase tracking-[0.14em] font-medium rounded-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Eye size={14} /> Quick View & Options
          </button>
        </div>

        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-[#7A6F69] mb-1.5">
              <span>{product.subCategory}</span>
              <span className="flex items-center gap-1 font-medium text-[#2C2523]">
                <Star size={13} className="fill-[#C99649] text-[#C99649]" />
                {product.rating} <span className="text-[#7A6F69]">({product.reviews})</span>
              </span>
            </div>
            <h3
              onClick={() => openProductModal(product)}
              className="font-serif text-xl font-semibold text-[#2C2523] leading-snug cursor-pointer hover:text-[#C2593F] transition line-clamp-2"
            >
              {product.name}
            </h3>
            <p className="text-xs text-[#6E635D] mt-1.5 line-clamp-2 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="mt-4 pt-3.5 border-t border-[#F0E8DC] flex items-center justify-between gap-2">
            <div>
              <span className="text-lg font-semibold text-[#2C2523]">{formatINR(product.price)}</span>
              {product.originalPrice && (
                <span className="text-xs text-[#9A8E87] line-through ml-2">
                  {formatINR(product.originalPrice)}
                </span>
              )}
            </div>
            <button
              onClick={() => addToCart(product)}
              className="px-4 py-2 rounded-xl bg-[#F7F3EB] hover:bg-[#C2593F] text-[#2C2523] hover:text-white text-xs font-semibold tracking-wide transition-colors flex items-center gap-1.5"
            >
              <ShoppingBag size={14} /> Add
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2C2523] font-sans selection:bg-[#C2593F]/20 selection:text-[#2C2523]">
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        .font-serif { font-family: 'Cormorant Garamond', Georgia, serif; }
        .font-sans { font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif; }
      `}</style>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-24 right-6 z-50 bg-[#2C2523] text-[#FDFBF7] px-5 py-3 rounded-xl shadow-xl border border-[#C2593F]/40 flex items-center gap-2.5 text-sm animate-bounce">
          <Sparkles size={16} className="text-[#D99B94]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top Announcement Bar */}
      <div className="bg-[#2C2523] text-[#F7F3EB] text-xs py-2.5 px-4 text-center tracking-wide">
        <span className="text-[#D99B94] font-medium">Handcrafted in Sanganer, Jaipur</span> • Free Insured Shipping Across India Above ₹1,999 • Use Code{' '}
        <span className="underline font-semibold text-white">SANGANER10</span> for 10% Off
      </div>

      {/* Sticky Navigation Header */}
      <header className="sticky top-0 z-40 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#E8DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#2C2523] hover:bg-[#F7F3EB]"
            aria-label="Open Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Brand Logo */}
          <div
            onClick={() => navigateTo('home')}
            className="cursor-pointer flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-full bg-[#C2593F]/10 border border-[#C2593F]/30 flex items-center justify-center text-[#C2593F] group-hover:bg-[#C2593F] group-hover:text-white transition">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M12 3C14 7 17 9.5 21 11C17 12.5 14 15 12 19C10 15 7 12.5 3 11C7 9.5 10 7 12 3Z" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="12" cy="11" r="2.2" fill="currentColor" />
              </svg>
            </div>
            <div>
              <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#2C2523] block leading-none">
                Sanganer & Loom
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#8C7E77] block mt-0.5">
                Jaipur • Hand Block Studio
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
            {[
              { id: 'home', label: 'Home' },
              { id: 'lampshades', label: 'Lampshades Collection' },
              { id: 'decor', label: 'Home Decor' },
              { id: 'about', label: 'Our Story & Contact' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`relative py-2 transition-colors ${
                  activePage === item.id
                    ? 'text-[#C2593F] font-semibold'
                    : 'text-[#2C2523] hover:text-[#C2593F]'
                }`}
              >
                {item.label}
                {activePage === item.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C2593F] rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search Products"
              className="p-2.5 rounded-full hover:bg-[#F7F3EB] text-[#2C2523] transition"
            >
              <Search size={20} />
            </button>

            <button
              onClick={() => setWishlistOpen(true)}
              aria-label="Wishlist"
              className="relative p-2.5 rounded-full hover:bg-[#F7F3EB] text-[#2C2523] transition"
            >
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#D99B94] text-[#2C2523] text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setAuthModalOpen(true)}
              aria-label="Account"
              className="p-2.5 rounded-full hover:bg-[#F7F3EB] text-[#2C2523] transition flex items-center gap-1.5"
            >
              <User size={20} />
              {user && (
                <span className="hidden md:inline text-xs font-medium text-[#C2593F]">
                  Hi, {user.name.split(' ')[0]}
                </span>
              )}
            </button>

            <button
              onClick={() => setCartOpen(true)}
              aria-label="Shopping Bag"
              className="relative p-2.5 rounded-full bg-[#F7F3EB] hover:bg-[#C2593F] text-[#2C2523] hover:text-white transition flex items-center gap-2 px-3.5"
            >
              <ShoppingBag size={19} />
              <span className="text-xs font-semibold">{cartCount}</span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FDFBF7] border-b border-[#E8DFD3] px-6 py-5 space-y-3">
            {[
              { id: 'home', label: 'Home' },
              { id: 'lampshades', label: 'Lampshades Collection' },
              { id: 'decor', label: 'Home Decor Collection' },
              { id: 'about', label: 'About Us / Our Story' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`block w-full text-left py-2.5 text-base font-medium border-b border-[#F0E8DC] ${
                  activePage === item.id ? 'text-[#C2593F]' : 'text-[#2C2523]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ================================================================= */}
      {/* PAGE 1: HOME PAGE                                                 */}
      {/* ================================================================= */}
      {activePage === 'home' && (
        <main>
          {/* Hero Banner */}
          <section className="relative overflow-hidden bg-gradient-to-br from-[#F7F3EB] via-[#FDFBF7] to-[#F3E6E2]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24 grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6 z-10">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-[#E8DFD3] text-xs uppercase tracking-[0.18em] text-[#C2593F] font-semibold">
                  <Sparkles size={14} /> Handcrafted in Rajasthan
                </div>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#2C2523] leading-[1.12]">
                  Bring Your Home to Life with <span className="italic text-[#C2593F]">Handmade Elegance.</span>
                </h1>
                <p className="text-base sm:text-lg text-[#5C524D] leading-relaxed max-w-xl">
                  Heirloom Sanganeri hand-block printed lampshades, breathable mulmul dohars, and artisanal textiles—stamped by master chhipa artisans in Jaipur using natural botanical dyes.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    onClick={() => navigateTo('lampshades')}
                    className="px-7 py-4 rounded-xl bg-[#C2593F] hover:bg-[#A94931] text-white text-sm font-semibold tracking-wide transition shadow-lg shadow-[#C2593F]/20 flex items-center gap-2"
                  >
                    Explore Lampshades <ArrowRight size={17} />
                  </button>
                  <button
                    onClick={() => navigateTo('decor')}
                    className="px-7 py-4 rounded-xl bg-white hover:bg-[#F7F3EB] text-[#2C2523] border border-[#D8CBB8] text-sm font-semibold tracking-wide transition"
                  >
                    Shop Home Decor
                  </button>
                </div>
                <div className="pt-4 flex items-center gap-8 text-xs text-[#6E635D]">
                  <div>
                    <span className="font-serif text-2xl font-bold text-[#2C2523] block">100%</span>
                    Hand-Carved Teak Blocks
                  </div>
                  <div className="h-8 w-[1px] bg-[#E0D5C5]" />
                  <div>
                    <span className="font-serif text-2xl font-bold text-[#2C2523] block">45+</span>
                    Master Artisan Families
                  </div>
                  <div className="h-8 w-[1px] bg-[#E0D5C5]" />
                  <div>
                    <span className="font-serif text-2xl font-bold text-[#2C2523] block">4.9 ★</span>
                    12,000+ Indian Homes
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 relative">
                <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white aspect-[4/4.3]">
                  <img
                    src="https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1100&q=85"
                    alt="Handcrafted Sanganeri Block Printed Lampshade"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2C2523]/40 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-[#FDFBF7]/95 backdrop-blur-md p-4 rounded-2xl border border-[#E8DFD3] flex items-center justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-[#C2593F] font-semibold">
                        Signature Piece
                      </p>
                      <p className="font-serif text-lg font-semibold text-[#2C2523]">
                        Gulab Bagh Madder Lampshade
                      </p>
                    </div>
                    <button
                      onClick={() => openProductModal(PRODUCTS[0])}
                      className="px-4 py-2 rounded-xl bg-[#2C2523] text-white text-xs font-medium hover:bg-[#C2593F] transition"
                    >
                      View • ₹2,450
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Short Brand Introduction */}
          <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
            <span className="text-xs uppercase tracking-[0.22em] text-[#C2593F] font-semibold">
              The Soul of Sanganer
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#2C2523] mt-3 leading-tight">
              Where 500 Years of Rajasthani Printmaking Meets Contemporary Living
            </h2>
            <SanganeriMotifDivider />
            <p className="text-[#5C524D] text-base sm:text-lg leading-relaxed mt-4">
              Born in the historic craft town of Sanganer near Jaipur, every Sanganer & Loom creation begins as raw unbleached cotton, sun-dried along riverbanks, and hand-stamped block by block with natural pomegranate, indigo, and madder root pigments. No two pieces are ever identical—each carries the quiet heartbeat of the artisan’s hand.
            </p>
            <button
              onClick={() => navigateTo('about')}
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#C2593F] hover:text-[#2C2523] transition border-b border-[#C2593F] pb-1"
            >
              Read Our Craft Story <ArrowRight size={15} />
            </button>
          </section>

          {/* Featured Product Collections */}
          <section className="py-14 bg-[#F7F3EB]/70 border-y border-[#EAE0D2]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#C2593F] font-semibold">
                    Curated Categories
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2C2523] mt-1">
                    Shop by Artisanal Collection
                  </h2>
                </div>
                <p className="text-sm text-[#6E635D] max-w-md">
                  From glowing hand-pleated lampshades to heirloom Jaipuri razais, explore pieces crafted for warm Indian homes.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    title: 'Table & Hanging Lampshades',
                    subtitle: 'Warm ambient lighting',
                    img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80',
                    action: () => navigateTo('lampshades', 'All')
                  },
                  {
                    title: 'Bedsheets & Dohars',
                    subtitle: '220 TC pure mulmul & cambric',
                    img: 'https://images.unsplash.com/photo-1616627547584-bf28cee262db?auto=format&fit=crop&w=700&q=80',
                    action: () => navigateTo('decor', 'Hand Block Printed Bedsheets')
                  },
                  {
                    title: 'Cushions & Table Linen',
                    subtitle: 'Festive & everyday accents',
                    img: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=700&q=80',
                    action: () => navigateTo('decor', 'Cushion Covers')
                  },
                  {
                    title: 'Totes, Quilts & Yardage',
                    subtitle: 'Carry & craft the heritage',
                    img: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=80',
                    action: () => navigateTo('decor', 'Tote Bags')
                  }
                ].map((col, i) => (
                  <div
                    key={i}
                    onClick={col.action}
                    className="group relative rounded-2xl overflow-hidden aspect-[4/5] cursor-pointer shadow-md"
                  >
                    <img
                      src={col.img}
                      alt={col.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2C2523]/85 via-[#2C2523]/25 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <p className="text-xs text-[#E8C5BE] tracking-wider uppercase">{col.subtitle}</p>
                      <h3 className="font-serif text-2xl font-semibold mt-0.5 leading-snug">
                        {col.title}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium mt-3 text-[#FDFBF7] group-hover:translate-x-1 transition-transform">
                        Explore Collection <ChevronRight size={14} />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Best-Selling Products */}
          <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#C2593F] font-semibold">
                  Most Loved Across India
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2C2523] mt-1">
                  Bestselling Handcrafted Pieces
                </h2>
              </div>
              <button
                onClick={() => navigateTo('lampshades')}
                className="text-sm font-semibold text-[#C2593F] hover:text-[#2C2523] flex items-center gap-1.5"
              >
                View All Products <ArrowRight size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
              {PRODUCTS.filter((p) => p.badge === 'Bestseller' || p.id === 'hd-8')
                .slice(0, 4)
                .map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
            </div>
          </section>

          {/* Why Choose Us Section */}
          <section className="py-16 bg-[#2C2523] text-[#FDFBF7]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <span className="text-xs uppercase tracking-[0.22em] text-[#D99B94] font-semibold">
                  The Sanganer & Loom Promise
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold mt-2">
                  Authentic Craft, Thoughtfully Delivered
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  {
                    icon: <Sparkles className="text-[#D99B94]" size={26} />,
                    title: '100% Hand Block Printed',
                    desc: 'Stamped by hand using seasoned teakwood blocks—never digitally printed or mass-produced.'
                  },
                  {
                    icon: <Award className="text-[#D99B94]" size={26} />,
                    title: 'Natural & AZO-Free Dyes',
                    desc: 'Earth-friendly pigments derived from madder root, pomegranate peel, indigo, and iron.'
                  },
                  {
                    icon: <ShieldCheck className="text-[#D99B94]" size={26} />,
                    title: 'Direct Artisan Fair-Trade',
                    desc: 'Every purchase directly sustains third-generation chhipa printing families in Sanganer.'
                  },
                  {
                    icon: <Truck className="text-[#D99B94]" size={26} />,
                    title: 'Crush-Proof Safe Packaging',
                    desc: 'Custom reinforced boxes ensure delicate lampshades reach your doorstep in pristine shape.'
                  }
                ].map((feat, i) => (
                  <div
                    key={i}
                    className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#D99B94]/40 transition"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#C2593F]/20 flex items-center justify-center mb-4">
                      {feat.icon}
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-white">{feat.title}</h3>
                    <p className="text-sm text-[#D6CBC4] mt-2 leading-relaxed">{feat.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* New Arrivals Section */}
          <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#7D8B74] font-semibold">
                  Fresh From the Printing Tables
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2C2523] mt-1">
                  New Seasonal Arrivals
                </h2>
              </div>
              <button
                onClick={() => navigateTo('decor')}
                className="text-sm font-semibold text-[#C2593F] hover:text-[#2C2523] flex items-center gap-1.5"
              >
                Explore Home Decor <ArrowRight size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
              {PRODUCTS.filter((p) => p.isNew)
                .slice(0, 4)
                .map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
            </div>
          </section>

          {/* Customer Reviews & Testimonials */}
          <section className="py-16 bg-[#F7F3EB] border-y border-[#E8DFD3]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <span className="text-xs uppercase tracking-[0.2em] text-[#C2593F] font-semibold">
                  Kind Words From Patrons
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2C2523] mt-1">
                  Stories From Homes Across India
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {REVIEWS.map((rev) => (
                  <div
                    key={rev.id}
                    className="bg-[#FDFBF7] p-7 rounded-2xl border border-[#E6DCD0] shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-1 text-[#C99649] mb-4">
                        {[...Array(rev.rating)].map((_, idx) => (
                          <Star key={idx} size={16} className="fill-[#C99649]" />
                        ))}
                      </div>
                      <p className="text-[#4A413D] text-sm sm:text-base leading-relaxed italic">
                        “{rev.text}”
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[#EFE7DB]">
                      <p className="font-serif text-lg font-semibold text-[#2C2523]">
                        {rev.name} <span className="text-xs font-sans font-normal text-[#7A6F69]">• {rev.city}</span>
                      </p>
                      <p className="text-xs text-[#C2593F] mt-0.5">Verified Buyer • {rev.product}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Instagram Gallery */}
          <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#C2593F] font-semibold">
                  @sanganerandloom
                </span>
                <h2 className="font-serif text-3xl font-semibold text-[#2C2523] mt-1">
                  Life Around the Block-Printing Table
                </h2>
              </div>
              <a
                href="#instagram"
                onClick={(e) => {
                  e.preventDefault();
                  showToast('Opening @sanganerandloom gallery');
                }}
                className="px-5 py-2.5 rounded-xl border border-[#D8CBB8] hover:border-[#C2593F] text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition"
              >
                <Instagram size={15} className="text-[#C2593F]" /> Follow on Instagram
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {INSTAGRAM_POSTS.map((post) => (
                <div
                  key={post.id}
                  onClick={() => showToast(post.caption)}
                  className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer bg-[#F7F3EB]"
                >
                  <img
                    src={post.img}
                    alt={post.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-[#2C2523]/60 opacity-0 group-hover:opacity-100 transition-opacity p-3 flex flex-col items-center justify-center text-center text-white">
                    <Instagram size={20} className="mb-1.5 text-[#D99B94]" />
                    <p className="text-[11px] leading-snug line-clamp-3">{post.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Newsletter Subscription */}
          <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
            <div className="rounded-3xl bg-gradient-to-r from-[#F3E6E2] via-[#F7F3EB] to-[#EAE3D5] border border-[#E2D6C5] p-8 sm:p-12 text-center">
              <span className="text-xs uppercase tracking-[0.2em] text-[#C2593F] font-semibold">
                Join the Craft Circle
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2C2523] mt-2">
                Receive 10% Off Your First Heirloom Order
              </h2>
              <p className="text-sm sm:text-base text-[#5C524D] max-w-lg mx-auto mt-2">
                Early access to small-batch festive lampshades, artisan stories from Jaipur, and private studio previews.
              </p>

              {newsletterSubscribed ? (
                <div className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#7D8B74] text-white text-sm font-medium">
                  <Check size={17} /> Welcome! Use code <strong className="underline">SANGANER10</strong> at checkout.
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (newsletterEmail.trim()) {
                      setNewsletterSubscribed(true);
                      showToast('Subscribed! Code SANGANER10 unlocked.');
                    }
                  }}
                  className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
                >
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 px-4 py-3.5 rounded-xl bg-white border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#C2593F]"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3.5 rounded-xl bg-[#C2593F] hover:bg-[#A94931] text-white text-sm font-semibold transition"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </section>
        </main>
      )}

      {/* ================================================================= */}
      {/* PAGE 2 & 3: LAMPSHADES COLLECTION & HOME DECOR COLLECTION         */}
      {/* ================================================================= */}
      {(activePage === 'lampshades' || activePage === 'decor') && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          {/* Collection Banner */}
          <div className="rounded-3xl bg-[#F7F3EB] border border-[#E6DCD0] p-8 sm:p-12 mb-10 relative overflow-hidden">
            <div className="max-w-2xl relative z-10">
              <span className="text-xs uppercase tracking-[0.2em] text-[#C2593F] font-semibold">
                {activePage === 'lampshades' ? 'Handcrafted Illumination' : 'Artisanal Living'}
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#2C2523] mt-2">
                {activePage === 'lampshades'
                  ? 'Sanganeri Block Printed Lampshades'
                  : 'Handcrafted Indian Home Decor'}
              </h1>
              <p className="text-sm sm:text-base text-[#5C524D] mt-3 leading-relaxed">
                {activePage === 'lampshades'
                  ? 'Explore table lampshades, hanging lanterns, scalloped designer silhouettes, and traditional Sanganeri floral prints crafted on pure mulmul and Kota Doria.'
                  : 'Discover breathable hand-block printed bedsheets, mulmul dohars, Jaipuri razais, table covers, cushions, totes, and unstitched artisanal yardage.'}
              </p>
            </div>
          </div>

          {/* Category Pill Tabs */}
          <div className="flex items-center gap-2.5 overflow-x-auto pb-4 mb-6 scrollbar-none">
            {(activePage === 'lampshades'
              ? [
                  'All',
                  'Table Lampshades',
                  'Hanging Lampshades',
                  'Floral Printed Lampshades',
                  'Traditional Sanganeri Printed Lampshades',
                  'Designer Lampshades'
                ]
              : [
                  'All',
                  'Hand Block Printed Bedsheets',
                  'Table Covers',
                  'Dohars',
                  'Cushion Covers',
                  'Tote Bags',
                  'Handbags',
                  'Fabric',
                  'Quilts',
                  'Decorative Home Accessories'
                ]
            ).map((sub) => (
              <button
                key={sub}
                onClick={() => setSelectedSubCategory(sub)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold transition border ${
                  selectedSubCategory === sub
                    ? 'bg-[#C2593F] text-white border-[#C2593F]'
                    : 'bg-white text-[#2C2523] border-[#E0D5C5] hover:border-[#C2593F]'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>

          {/* Filters & Sorting Bar */}
          <div className="bg-white rounded-2xl border border-[#E8DFD3] p-4 sm:p-5 mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#6E635D]">
                <SlidersHorizontal size={15} className="text-[#C2593F]" /> Filter By:
              </div>

              {/* Color Filter */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#6E635D]">Color:</span>
                {['All', 'Terracotta', 'Pink', 'Ivory', 'Sage', 'Beige', 'Gold'].map((col) => (
                  <button
                    key={col}
                    onClick={() => setSelectedColor(col)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                      selectedColor === col
                        ? 'bg-[#2C2523] text-white'
                        : 'bg-[#F7F3EB] text-[#4A413D] hover:bg-[#EBE2D3]'
                    }`}
                  >
                    {col}
                  </button>
                ))}
              </div>

              {/* Price Filter */}
              <div className="flex items-center gap-3">
                <span className="text-xs text-[#6E635D]">
                  Max Price: <strong className="text-[#2C2523]">{formatINR(maxPrice)}</strong>
                </span>
                <input
                  type="range"
                  min={500}
                  max={6000}
                  step={250}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-28 accent-[#C2593F] cursor-pointer"
                />
              </div>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 ml-auto">
              <span className="text-xs text-[#6E635D]">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#F7F3EB] border border-[#E0D5C5] rounded-xl px-3 py-2 text-xs font-medium text-[#2C2523] focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-[#E8DFD3]">
              <p className="font-serif text-2xl text-[#2C2523]">No handcrafted pieces match these exact filters.</p>
              <button
                onClick={() => {
                  setSelectedSubCategory('All');
                  setSelectedColor('All');
                  setMaxPrice(6000);
                }}
                className="mt-4 px-5 py-2.5 rounded-xl bg-[#C2593F] text-white text-xs font-semibold"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>
      )}

      {/* ================================================================= */}
      {/* PAGE 4: ABOUT US / OUR STORY & CONTACT US PAGE                    */}
      {/* ================================================================= */}
      {activePage === 'about' && (
        <main>
          {/* Editorial Hero */}
          <section className="bg-[#F7F3EB] border-b border-[#E8DFD3] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <span className="text-xs uppercase tracking-[0.22em] text-[#C2593F] font-semibold">
                Our Heritage & Craftsmanship
              </span>
              <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#2C2523] mt-3 leading-tight">
                Preserving the Living Art of Sanganer, One Stamp at a Time
              </h1>
              <SanganeriMotifDivider />
              <p className="text-base sm:text-lg text-[#5C524D] leading-relaxed mt-4">
                Founded in Jaipur, Sanganer & Loom was born from a deep reverence for the 16th-century hand block printing traditions of Sanganer—a craft celebrated worldwide for its delicate floral motifs, razor-sharp outlines, and luminous ivory backgrounds.
              </p>
            </div>
          </section>

          {/* Story Split Sections */}
          <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1000&q=85"
                  alt="Artisan Block Printing in Sanganer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-5">
                <span className="text-xs uppercase tracking-[0.2em] text-[#C2593F] font-semibold">
                  01 • The Chhipa Community
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2C2523]">
                  Human Hands Over High-Speed Machines
                </h2>
                <p className="text-[#5C524D] leading-relaxed">
                  In an age of fast, synthetic home decor, true Sanganeri block printing remains an unhurried meditation. Master block carvers spend weeks chiseling intricate lotus, poppy, and marigold motifs into seasoned teakwood blocks.
                </p>
                <p className="text-[#5C524D] leading-relaxed">
                  Our chhipa printers then dip each block into natural dye trays and press them onto taut cotton fabric with practiced rhythmic precision—aligning up to five separate color blocks purely by eye.
                </p>
              </div>
            </div>

            {/* 4-Step Craft Process */}
            <div className="bg-[#FDFBF7] rounded-3xl border border-[#E8DFD3] p-8 sm:p-12">
              <div className="text-center max-w-xl mx-auto mb-10">
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2C2523]">
                  From Raw Cotton to Glowing Lampshade
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    step: 'Step 01',
                    title: 'Sun-Bleaching & Harad Wash',
                    desc: 'Unbleached mulmul cotton is washed in river water and soaked in myrobalan (harad) to prepare fibers for natural dyes.'
                  },
                  {
                    step: 'Step 02',
                    title: 'Teakwood Block Stamping',
                    desc: 'Outlines are printed first with traditional syahi ink, followed by hand-stamped botanical color fillers.'
                  },
                  {
                    step: 'Step 03',
                    title: 'Solar Curing in Jaipur',
                    desc: 'Printed fabrics are spread across open desert fields under the Rajasthani sun to lock in rich, earthy hues.'
                  },
                  {
                    step: 'Step 04',
                    title: 'Hand-Loomed Shade Framing',
                    desc: 'Fabric is laminated onto archival parchment and hand-bound onto powder-coated brass lampshade frames.'
                  }
                ].map((s, i) => (
                  <div key={i} className="p-5 rounded-2xl bg-[#F7F3EB]">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#C2593F]">
                      {s.step}
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-[#2C2523] mt-1">{s.title}</h3>
                    <p className="text-xs text-[#5C524D] mt-2 leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Us Section */}
            <div id="contact-section" className="grid lg:grid-cols-12 gap-10 bg-white rounded-3xl border border-[#E8DFD3] p-8 sm:p-12 shadow-sm">
              <div className="lg:col-span-5 space-y-6">
                <span className="text-xs uppercase tracking-[0.2em] text-[#C2593F] font-semibold">
                  Visit or Write to Us
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2C2523]">
                  Bespoke Orders & Studio Inquiries
                </h2>
                <p className="text-sm text-[#5C524D] leading-relaxed">
                  Looking for custom lampshade dimensions for an interior project, boutique hotel, or festive gifting? Our Jaipur design team would love to assist you.
                </p>

                <div className="space-y-4 pt-2 text-sm">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="text-[#C2593F] shrink-0 mt-1" size={18} />
                    <div>
                      <strong className="block text-[#2C2523]">Sanganer & Loom Studio</strong>
                      <span className="text-[#6E635D]">
                        Plot 14, Chhipa Mohalla, Near Sanganer Stadium, Jaipur, Rajasthan 302029
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3.5">
                    <Phone className="text-[#C2593F] shrink-0" size={18} />
                    <span className="text-[#4A413D]">+91 98290 45120 (Mon–Sat, 10 AM – 7 PM IST)</span>
                  </div>
                  <div className="flex items-center gap-3.5">
                    <Mail className="text-[#C2593F] shrink-0" size={18} />
                    <span className="text-[#4A413D]">namaste@sanganerandloom.in</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                {contactSubmitted ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8 rounded-2xl bg-[#F7F3EB]">
                    <div className="w-12 h-12 rounded-full bg-[#7D8B74] text-white flex items-center justify-center mb-3">
                      <Check size={24} />
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-[#2C2523]">
                      Dhanyavaad! Message Received
                    </h3>
                    <p className="text-sm text-[#5C524D] mt-1 max-w-md">
                      Our Jaipur studio concierge will respond to your inquiry within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setContactSubmitted(true);
                      showToast('Message sent to Jaipur studio!');
                    }}
                    className="space-y-4"
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#4A413D] mb-1.5">Your Name</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Aarav Sharma"
                          className="w-full px-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#DFD4C4] text-sm focus:outline-none focus:border-[#C2593F]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#4A413D] mb-1.5">Email Address</label>
                        <input
                          type="email"
                          required
                          placeholder="aarav@example.com"
                          className="w-full px-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#DFD4C4] text-sm focus:outline-none focus:border-[#C2593F]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#4A413D] mb-1.5">Inquiry Type</label>
                      <select className="w-full px-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#DFD4C4] text-sm focus:outline-none focus:border-[#C2593F]">
                        <option>Custom Lampshade Size / Interior Project</option>
                        <option>Order & Shipping Assistance</option>
                        <option>Wholesale / Boutique Partnership</option>
                        <option>Festive & Corporate Gifting</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#4A413D] mb-1.5">Message</label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Tell us about your space or custom requirements..."
                        className="w-full px-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#DFD4C4] text-sm focus:outline-none focus:border-[#C2593F]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-7 py-3.5 rounded-xl bg-[#C2593F] hover:bg-[#A94931] text-white text-sm font-semibold transition"
                    >
                      Send Message to Studio
                    </button>
                  </form>
                )}
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ================================================================= */}
      {/* FOOTER                                                            */}
      {/* ================================================================= */}
      <footer className="bg-[#231D1B] text-[#E6DCD2] pt-16 pb-10 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="space-y-4">
            <h3 className="font-serif text-3xl font-semibold text-white">Sanganer & Loom</h3>
            <p className="text-sm text-[#B8ABA3] leading-relaxed">
              Celebrating authentic Rajasthani hand-block printed lampshades and heirloom home textiles crafted with natural dyes in Jaipur, India.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#ig"
                onClick={(e) => e.preventDefault()}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C2593F] flex items-center justify-center transition"
              >
                <Instagram size={16} />
              </a>
              <a
                href="#fb"
                onClick={(e) => e.preventDefault()}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C2593F] flex items-center justify-center transition"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#D99B94] font-semibold mb-4">
              Collections
            </h4>
            <ul className="space-y-2.5 text-sm text-[#C4B8B0]">
              <li>
                <button onClick={() => navigateTo('lampshades', 'Table Lampshades')} className="hover:text-white">
                  Table Lampshades
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('lampshades', 'Hanging Lampshades')} className="hover:text-white">
                  Hanging Lantern Shades
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('decor', 'Hand Block Printed Bedsheets')} className="hover:text-white">
                  Sanganeri Bedsheets & Dohars
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('decor', 'Quilts')} className="hover:text-white">
                  Jaipuri Hand-Carded Razais
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('decor', 'Cushion Covers')} className="hover:text-white">
                  Cushion Covers & Table Linen
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#D99B94] font-semibold mb-4">
              Studio & Care
            </h4>
            <ul className="space-y-2.5 text-sm text-[#C4B8B0]">
              <li>
                <button onClick={() => navigateTo('about')} className="hover:text-white">
                  Our Artisan Story
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('about')} className="hover:text-white">
                  Bespoke Interior Orders
                </button>
              </li>
              <li>
                <button onClick={() => setAuthModalOpen(true)} className="hover:text-white">
                  Customer Login / Register
                </button>
              </li>
              <li>
                <span className="text-[#9E9189]">7-Day Easy Returns & Exchanges</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#D99B94] font-semibold mb-4">
              Jaipur Workshop
            </h4>
            <ul className="space-y-2.5 text-sm text-[#C4B8B0]">
              <li>Plot 14, Chhipa Mohalla, Sanganer, Jaipur 302029</li>
              <li>+91 98290 45120</li>
              <li>namaste@sanganerandloom.in</li>
              <li className="pt-2 text-xs text-[#9E9189]">
                Accepted Payments: UPI, RuPay, Visa, Mastercard, NetBanking & Cash on Delivery
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#9E9189] gap-4">
          <p>© {new Date().getFullYear()} Sanganer & Loom Handicrafts Pvt. Ltd. All rights reserved.</p>
          <p>Handcrafted with pride in Rajasthan, India.</p>
        </div>
      </footer>

      {/* ================================================================= */}
      {/* FLOATING WHATSAPP CONCIERGE BUTTON                                */}
      {/* ================================================================= */}
      <div className="fixed bottom-6 right-6 z-40">
        {whatsappOpen && (
          <div className="mb-3 w-80 bg-white rounded-2xl shadow-2xl border border-[#E6DCD0] overflow-hidden">
            <div className="bg-[#256D47] text-white p-4 flex items-center justify-between">
              <div>
                <p className="font-semibold text-sm">Sanganer & Loom Concierge</p>
                <p className="text-[11px] text-white/80">Typically replies in 5 mins • Jaipur Studio</p>
              </div>
              <button onClick={() => setWhatsappOpen(false)} className="text-white/80 hover:text-white">
                <X size={18} />
              </button>
            </div>
            <div className="p-4 bg-[#F7F3EB] text-xs text-[#2C2523] space-y-3">
              <div className="bg-white p-3 rounded-xl shadow-sm">
                Namaste! Need help choosing the right lampshade size for your lamp base or want live video photos from our Jaipur studio?
              </div>
              <a
                href="https://wa.me/919829045120?text=Namaste%20Sanganer%20%26%20Loom!%20I%20would%20like%20help%20with%20a%20product."
                target="_blank"
                rel="noreferrer"
                className="block w-full py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold text-center transition"
              >
                Start WhatsApp Chat
              </a>
            </div>
          </div>
        )}
        <button
          onClick={() => setWhatsappOpen(!whatsappOpen)}
          aria-label="Chat on WhatsApp"
          className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1FB858] text-white shadow-xl flex items-center justify-center transition-transform hover:scale-105"
        >
          <MessageCircle size={28} />
        </button>
      </div>

      {/* ================================================================= */}
      {/* PRODUCT DETAIL MODAL (PDP)                                        */}
      {/* ================================================================= */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-[#2C2523]/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FDFBF7] rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-[#E6DCD0] grid md:grid-cols-2 relative my-8">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-[#2C2523] hover:bg-[#C2593F] hover:text-white transition shadow"
            >
              <X size={20} />
            </button>

            <div className="bg-[#F7F3EB] aspect-square md:aspect-auto">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div>
                <span className="text-xs uppercase tracking-[0.18em] text-[#C2593F] font-semibold">
                  {selectedProduct.subCategory}
                </span>
                <h2 className="font-serif text-3xl font-semibold text-[#2C2523] mt-1 leading-tight">
                  {selectedProduct.name}
                </h2>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-2xl font-bold text-[#2C2523]">
                    {formatINR(selectedProduct.price)}
                  </span>
                  {selectedProduct.originalPrice && (
                    <span className="text-sm text-[#9A8E87] line-through">
                      {formatINR(selectedProduct.originalPrice)}
                    </span>
                  )}
                  <span className="text-xs bg-[#7D8B74]/15 text-[#4E5C45] font-semibold px-2.5 py-0.5 rounded-full">
                    Inclusive of GST
                  </span>
                </div>

                <p className="text-sm text-[#5C524D] mt-4 leading-relaxed">
                  {selectedProduct.description}
                </p>

                {/* Color Selection */}
                <div className="mt-5">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#4A413D] mb-2">
                    Natural Dye Shade: <span className="text-[#C2593F]">{modalColor}</span>
                  </span>
                  <div className="flex items-center gap-2.5">
                    {selectedProduct.colors.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => setModalColor(c.name)}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium transition ${
                          modalColor === c.name
                            ? 'border-[#C2593F] bg-[#C2593F]/10 text-[#2C2523]'
                            : 'border-[#E0D5C5] bg-white text-[#6E635D]'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/15"
                          style={{ backgroundColor: c.hex }}
                        />
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size Selection */}
                <div className="mt-4">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#4A413D] mb-2">
                    Select Size:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.sizes.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setModalSize(sz)}
                        className={`px-3.5 py-2 rounded-xl border text-xs font-semibold transition ${
                          modalSize === sz
                            ? 'bg-[#2C2523] text-white border-[#2C2523]'
                            : 'bg-white text-[#2C2523] border-[#E0D5C5] hover:border-[#2C2523]'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Craft Details */}
                <ul className="mt-5 space-y-1.5 border-t border-[#ECE3D5] pt-4">
                  {selectedProduct.details.map((d, i) => (
                    <li key={i} className="text-xs text-[#5C524D] flex items-center gap-2">
                      <Check size={14} className="text-[#7D8B74] shrink-0" /> {d}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <div className="flex items-center border border-[#D8CBB8] rounded-xl bg-white">
                  <button
                    onClick={() => setModalQty(Math.max(1, modalQty - 1))}
                    className="p-3 text-[#2C2523] hover:text-[#C2593F]"
                  >
                    <Minus size={15} />
                  </button>
                  <span className="px-3 text-sm font-semibold">{modalQty}</span>
                  <button
                    onClick={() => setModalQty(modalQty + 1)}
                    className="p-3 text-[#2C2523] hover:text-[#C2593F]"
                  >
                    <Plus size={15} />
                  </button>
                </div>

                <button
                  onClick={() => {
                    addToCart(selectedProduct, modalSize, modalColor, modalQty);
                    setSelectedProduct(null);
                    setCartOpen(true);
                  }}
                  className="flex-1 py-3.5 px-6 rounded-xl bg-[#C2593F] hover:bg-[#A94931] text-white text-sm font-semibold transition flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={17} /> Add to Bag • {formatINR(selectedProduct.price * modalQty)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* SEARCH OVERLAY MODAL                                              */}
      {/* ================================================================= */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-[#2C2523]/60 backdrop-blur-sm flex items-start justify-center pt-16 p-4">
          <div className="bg-[#FDFBF7] rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-[#E6DCD0]">
            <div className="flex items-center gap-3 border-b border-[#E6DCD0] pb-4">
              <Search size={20} className="text-[#C2593F]" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search lampshades, bedsheets, razai, terracotta, mulmul..."
                className="flex-1 bg-transparent text-base focus:outline-none"
              />
              <button onClick={() => setSearchOpen(false)} className="p-1.5 rounded-lg hover:bg-[#F7F3EB]">
                <X size={20} />
              </button>
            </div>

            <div className="mt-4 max-h-96 overflow-y-auto space-y-3">
              {searchQuery.trim() === '' ? (
                <div className="py-6 text-center text-xs text-[#7A6F69]">
                  Popular searches: Table Lampshades • Jaipuri Razai • Mulmul Dohar • Cushion Covers
                </div>
              ) : searchResults.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#6E635D]">
                  No products found for “{searchQuery}”.
                </p>
              ) : (
                searchResults.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      setSearchOpen(false);
                      openProductModal(item);
                    }}
                    className="flex items-center gap-4 p-2.5 rounded-2xl hover:bg-[#F7F3EB] cursor-pointer transition"
                  >
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover" />
                    <div className="flex-1">
                      <p className="text-xs text-[#C2593F] font-medium">{item.subCategory}</p>
                      <h4 className="font-serif text-lg font-semibold text-[#2C2523]">{item.name}</h4>
                    </div>
                    <span className="font-semibold text-sm">{formatINR(item.price)}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* SHOPPING CART DRAWER                                              */}
      {/* ================================================================= */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-[#2C2523]/60 backdrop-blur-sm flex justify-end">
          <div className="bg-[#FDFBF7] w-full max-w-md h-full flex flex-col justify-between shadow-2xl">
            <div className="p-6 border-b border-[#E6DCD0] flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#2C2523]">Your Shopping Bag</h2>
                <p className="text-xs text-[#6E635D]">{cartCount} handcrafted item(s)</p>
              </div>
              <button onClick={() => setCartOpen(false)} className="p-2 rounded-full hover:bg-[#F7F3EB]">
                <X size={20} />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="px-6 py-3 bg-[#F7F3EB] border-b border-[#E6DCD0] text-xs">
              {cartSubtotal >= 1999 ? (
                <span className="text-[#4E5C45] font-semibold flex items-center gap-1.5">
                  <Check size={15} /> Congratulations! You unlocked FREE Insured Shipping across India.
                </span>
              ) : (
                <span>
                  Add <strong>{formatINR(1999 - cartSubtotal)}</strong> more for <strong>FREE Shipping</strong>
                </span>
              )}
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-16">
                  <ShoppingBag size={40} className="mx-auto text-[#C8BBAE] mb-3" />
                  <p className="font-serif text-2xl text-[#2C2523]">Your bag is empty</p>
                  <p className="text-xs text-[#6E635D] mt-1">
                    Explore our Sanganeri lampshades and hand-blocked home decor.
                  </p>
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div
                    key={`${item.id}-${idx}`}
                    className="flex gap-4 p-3.5 rounded-2xl bg-white border border-[#EAE0D2]"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-24 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-serif text-base font-semibold text-[#2C2523] leading-snug">
                          {item.name}
                        </h4>
                        <p className="text-[11px] text-[#7A6F69] mt-0.5">
                          {item.selectedSize} • {item.selectedColor}
                        </p>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-[#E0D5C5] rounded-lg">
                          <button onClick={() => updateCartQty(idx, -1)} className="px-2 py-1">
                            <Minus size={12} />
                          </button>
                          <span className="px-2 text-xs font-semibold">{item.qty}</span>
                          <button onClick={() => updateCartQty(idx, 1)} className="px-2 py-1">
                            <Plus size={12} />
                          </button>
                        </div>
                        <span className="text-sm font-semibold">{formatINR(item.price * item.qty)}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-[#E6DCD0] bg-white space-y-4">
                {/* Promo Code */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                    placeholder="Promo code (try SANGANER10)"
                    className="flex-1 px-3.5 py-2 rounded-xl bg-[#FDFBF7] border border-[#DFD4C4] text-xs"
                  />
                  <button
                    onClick={() => {
                      if (promoCode === 'SANGANER10') {
                        setDiscountApplied(true);
                        showToast('10% Artisan Discount Applied!');
                      } else {
                        showToast('Try code SANGANER10 for 10% off');
                      }
                    }}
                    className="px-4 py-2 rounded-xl bg-[#2C2523] text-white text-xs font-semibold"
                  >
                    Apply
                  </button>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#6E635D]">
                    <span>Subtotal</span>
                    <span>{formatINR(cartSubtotal)}</span>
                  </div>
                  {discountApplied && (
                    <div className="flex justify-between text-[#4E5C45] font-medium">
                      <span>Discount (SANGANER10)</span>
                      <span>-{formatINR(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#6E635D]">
                    <span>Shipping</span>
                    <span>{shippingFee === 0 ? 'FREE' : formatINR(shippingFee)}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-[#2C2523] pt-2 border-t border-[#EFE7DB]">
                    <span>Total Payable</span>
                    <span>{formatINR(cartTotal)}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setCartOpen(false);
                    setOrderPlaced(null);
                    setCheckoutOpen(true);
                  }}
                  className="w-full py-3.5 rounded-xl bg-[#C2593F] hover:bg-[#A94931] text-white text-sm font-semibold transition flex items-center justify-center gap-2"
                >
                  Proceed to Secure Checkout <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* WISHLIST DRAWER                                                   */}
      {/* ================================================================= */}
      {wishlistOpen && (
        <div className="fixed inset-0 z-50 bg-[#2C2523]/60 backdrop-blur-sm flex justify-end">
          <div className="bg-[#FDFBF7] w-full max-w-md h-full flex flex-col justify-between shadow-2xl">
            <div className="p-6 border-b border-[#E6DCD0] flex items-center justify-between">
              <h2 className="font-serif text-2xl font-semibold text-[#2C2523]">Saved Wishlist ({wishlist.length})</h2>
              <button onClick={() => setWishlistOpen(false)} className="p-2 rounded-full hover:bg-[#F7F3EB]">
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {wishlist.length === 0 ? (
                <p className="text-center text-sm text-[#6E635D] py-16">No saved items yet.</p>
              ) : (
                PRODUCTS.filter((p) => wishlist.includes(p.id)).map((item) => (
                  <div key={item.id} className="flex gap-4 p-3.5 rounded-2xl bg-white border border-[#EAE0D2]">
                    <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover" />
                    <div className="flex-1">
                      <h4 className="font-serif text-base font-semibold text-[#2C2523]">{item.name}</h4>
                      <p className="text-sm font-semibold text-[#C2593F] mt-0.5">{formatINR(item.price)}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <button
                          onClick={() => {
                            addToCart(item);
                            setWishlistOpen(false);
                            setCartOpen(true);
                          }}
                          className="text-xs font-semibold underline text-[#2C2523]"
                        >
                          Move to Bag
                        </button>
                        <button
                          onClick={() => toggleWishlist(item.id, item.name)}
                          className="text-xs text-[#8C7E77] hover:text-red-600"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHECKOUT & ORDER SUMMARY MODAL (UPI / CARD / COD)                 */}
      {/* ================================================================= */}
      {checkoutOpen && (
        <div className="fixed inset-0 z-50 bg-[#2C2523]/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FDFBF7] rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl border border-[#E6DCD0] relative my-8">
            <button
              onClick={() => setCheckoutOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white border border-[#E6DCD0] hover:bg-[#F7F3EB]"
            >
              <X size={20} />
            </button>

            {orderPlaced ? (
              <div className="py-6 max-w-xl mx-auto text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-[#7D8B74] text-white flex items-center justify-center mx-auto">
                  <Check size={32} />
                </div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#C2593F] font-semibold">
                  Order Confirmed • {orderPlaced.id}
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2C2523]">
                  Dhanyavaad, {orderPlaced.customer}!
                </h2>
                <p className="text-sm text-[#5C524D]">
                  Your handcrafted order has been shared with our Jaipur workshop. A receipt has been sent to{' '}
                  <strong>{orderPlaced.email}</strong>.
                </p>

                <div className="bg-white rounded-2xl border border-[#E6DCD0] p-5 text-left text-xs space-y-2.5">
                  <div className="flex justify-between">
                    <span className="text-[#7A6F69]">Order Date:</span>
                    <span className="font-semibold">{orderPlaced.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7A6F69]">Payment Method:</span>
                    <span className="font-semibold">{orderPlaced.paymentMethod}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7A6F69]">Delivery Address:</span>
                    <span className="font-semibold text-right max-w-xs">{orderPlaced.address}</span>
                  </div>
                  <div className="border-t border-[#EFE7DB] pt-2.5 flex justify-between text-sm font-bold text-[#2C2523]">
                    <span>Amount Paid / Payable:</span>
                    <span>{formatINR(orderPlaced.total)}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setCheckoutOpen(false);
                    navigateTo('home');
                  }}
                  className="px-8 py-3.5 rounded-xl bg-[#C2593F] text-white text-sm font-semibold"
                >
                  Continue Exploring
                </button>
              </div>
            ) : (
              <div className="grid lg:grid-cols-12 gap-8">
                <form onSubmit={handleCheckoutSubmit} className="lg:col-span-7 space-y-5">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#C2593F] font-semibold">
                      Secure Indian Checkout
                    </span>
                    <h2 className="font-serif text-3xl font-semibold text-[#2C2523]">
                      Shipping & Payment Details
                    </h2>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3.5">
                    <input
                      name="fullName"
                      required
                      defaultValue={user?.name || ''}
                      placeholder="Full Name *"
                      className="px-4 py-3 rounded-xl bg-white border border-[#DFD4C4] text-sm"
                    />
                    <input
                      name="phone"
                      required
                      placeholder="Mobile Number (+91) *"
                      className="px-4 py-3 rounded-xl bg-white border border-[#DFD4C4] text-sm"
                    />
                  </div>
                  <input
                    name="email"
                    type="email"
                    required
                    defaultValue={user?.email || ''}
                    placeholder="Email Address for Order Updates *"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#DFD4C4] text-sm"
                  />
                  <input
                    name="address"
                    required
                    placeholder="House / Flat No., Street, Landmark *"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#DFD4C4] text-sm"
                  />
                  <div className="grid grid-cols-3 gap-3">
                    <input
                      name="city"
                      required
                      placeholder="City *"
                      className="px-4 py-3 rounded-xl bg-white border border-[#DFD4C4] text-sm"
                    />
                    <input
                      name="state"
                      required
                      placeholder="State *"
                      className="px-4 py-3 rounded-xl bg-white border border-[#DFD4C4] text-sm"
                    />
                    <input
                      name="pincode"
                      required
                      placeholder="PIN Code *"
                      className="px-4 py-3 rounded-xl bg-white border border-[#DFD4C4] text-sm"
                    />
                  </div>

                  {/* Payment Options */}
                  <div className="pt-2">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#4A413D] mb-2.5">
                      Select Payment Method
                    </span>
                    <div className="grid grid-cols-3 gap-2.5">
                      {[
                        { id: 'upi', label: 'UPI / QR', icon: <Smartphone size={16} /> },
                        { id: 'card', label: 'Debit / Credit Card', icon: <CreditCard size={16} /> },
                        { id: 'cod', label: 'Cash on Delivery', icon: <Banknote size={16} /> }
                      ].map((pm) => (
                        <button
                          type="button"
                          key={pm.id}
                          onClick={() => setPaymentMethod(pm.id)}
                          className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition ${
                            paymentMethod === pm.id
                              ? 'border-[#C2593F] bg-[#C2593F]/10 text-[#C2593F]'
                              : 'border-[#E0D5C5] bg-white text-[#4A413D]'
                          }`}
                        >
                          {pm.icon}
                          {pm.label}
                        </button>
                      ))}
                    </div>

                    {paymentMethod === 'upi' && (
                      <div className="mt-3 p-3.5 rounded-xl bg-[#F7F3EB] border border-[#E6DCD0]">
                        <input
                          type="text"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          placeholder="Enter UPI ID (e.g. yourname@okicici / @ybl)"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#DFD4C4] text-xs"
                        />
                        <p className="text-[11px] text-[#6E635D] mt-1.5">
                          Supports GPay, PhonePe, Paytm, BHIM & all Indian UPI apps.
                        </p>
                      </div>
                    )}

                    {paymentMethod === 'card' && (
                      <div className="mt-3 p-3.5 rounded-xl bg-[#F7F3EB] border border-[#E6DCD0] space-y-2.5">
                        <input
                          type="text"
                          placeholder="Card Number (RuPay / Visa / Mastercard)"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#DFD4C4] text-xs"
                        />
                        <div className="grid grid-cols-2 gap-2.5">
                          <input
                            type="text"
                            placeholder="MM / YY"
                            className="px-3.5 py-2.5 rounded-lg bg-white border border-[#DFD4C4] text-xs"
                          />
                          <input
                            type="password"
                            placeholder="CVV"
                            className="px-3.5 py-2.5 rounded-lg bg-white border border-[#DFD4C4] text-xs"
                          />
                        </div>
                      </div>
                    )}

                    {paymentMethod === 'cod' && (
                      <p className="mt-3 p-3.5 rounded-xl bg-[#F7F3EB] text-xs text-[#5C524D]">
                        Pay in cash or UPI scan at your doorstep upon delivery across 26,000+ Indian PIN codes.
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#C2593F] hover:bg-[#A94931] text-white text-sm font-semibold transition shadow-lg"
                  >
                    Place Order • {formatINR(cartTotal)}
                  </button>
                </form>

                {/* Order Summary Sidebar */}
                <div className="lg:col-span-5 bg-[#F7F3EB] rounded-2xl p-6 border border-[#E6DCD0] flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#2C2523] mb-4">
                      Order Summary
                    </h3>
                    <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                      {cart.map((item, i) => (
                        <div key={i} className="flex items-center justify-between text-xs gap-3">
                          <div className="flex items-center gap-2.5">
                            <img src={item.image} alt={item.name} className="w-11 h-11 rounded-lg object-cover" />
                            <div>
                              <p className="font-semibold text-[#2C2523] line-clamp-1">{item.name}</p>
                              <p className="text-[#7A6F69]">
                                {item.selectedSize} × {item.qty}
                              </p>
                            </div>
                          </div>
                          <span className="font-semibold shrink-0">{formatINR(item.price * item.qty)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-[#DFD4C4] pt-4 mt-4 space-y-2 text-xs">
                    <div className="flex justify-between text-[#6E635D]">
                      <span>Items Subtotal</span>
                      <span>{formatINR(cartSubtotal)}</span>
                    </div>
                    {discountApplied && (
                      <div className="flex justify-between text-[#4E5C45] font-medium">
                        <span>Promo (SANGANER10)</span>
                        <span>-{formatINR(discountAmount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-[#6E635D]">
                      <span>Insured Shipping</span>
                      <span>{shippingFee === 0 ? 'FREE' : formatINR(shippingFee)}</span>
                    </div>
                    <div className="flex justify-between text-base font-bold text-[#2C2523] pt-2 border-t border-[#DFD4C4]">
                      <span>Grand Total</span>
                      <span>{formatINR(cartTotal)}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* CUSTOMER LOGIN & REGISTRATION MODAL                               */}
      {/* ================================================================= */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#2C2523]/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FDFBF7] rounded-3xl max-w-md w-full p-7 shadow-2xl border border-[#E6DCD0] relative">
            <button
              onClick={() => setAuthModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-[#F7F3EB]"
            >
              <X size={19} />
            </button>

            <div className="text-center mb-6">
              <span className="text-xs uppercase tracking-[0.2em] text-[#C2593F] font-semibold">
                Patron Account
              </span>
              <h2 className="font-serif text-3xl font-semibold text-[#2C2523] mt-1">
                {authMode === 'login' ? 'Welcome Back' : 'Create Your Account'}
              </h2>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.target);
                setUser({
                  name: fd.get('name') || 'Rohan Mehta',
                  email: fd.get('email')
                });
                setAuthModalOpen(false);
                showToast('Signed in to Sanganer & Loom');
              }}
              className="space-y-4"
            >
              {authMode === 'register' && (
                <input
                  name="name"
                  required
                  placeholder="Full Name"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#DFD4C4] text-sm"
                />
              )}
              <input
                name="email"
                type="email"
                required
                placeholder="Email Address"
                className="w-full px-4 py-3 rounded-xl bg-white border border-[#DFD4C4] text-sm"
              />
              <input
                name="password"
                type="password"
                required
                placeholder="Password"
                className="w-full px-4 py-3 rounded-xl bg-white border border-[#DFD4C4] text-sm"
              />
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#C2593F] hover:bg-[#A94931] text-white text-sm font-semibold transition"
              >
                {authMode === 'login' ? 'Sign In' : 'Register Account'}
              </button>
            </form>

            <div className="mt-5 text-center text-xs text-[#6E635D]">
              {authMode === 'login' ? (
                <>
                  New to Sanganer & Loom?{' '}
                  <button
                    onClick={() => setAuthMode('register')}
                    className="text-[#C2593F] font-semibold underline"
                  >
                    Create an account
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    onClick={() => setAuthMode('login')}
                    className="text-[#C2593F] font-semibold underline"
                  >
                    Sign In
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

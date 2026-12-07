/**
 * Davfundant Foods - Central Brand Configuration
 * 
 * All brand information, WhatsApp numbers, social links, founder details,
 * menu items, and testimonials are centralized here for easy updates.
 */

const BRAND_CONFIG = {
  brand: {
    name: "Davfundant Foods",
    shortName: "Davfundant",
    tagline: "Your Satisfaction, Our Priority",
    heroHeadline: "Good Food. Made With Purpose.",
    heroSubheadline: "Quality food, thoughtfully prepared and proudly served by Davfundant Foods.",
    brandStoryHeading: "More Than Food. It's a Standard.",
    brandStoryText: "At Davfundant Foods, we believe that great food is an experience of trust, comfort, and care. Whether feeding a busy professional after a long workday, catering an unforgettable family celebration, or preparing signature Nigerian delicacies, we hold ourselves to an uncompromising standard of freshness, hygiene, and rich authentic taste.",
    orderNotice: "Freshly prepared. Delivery & Pickup only.",
    copyrightYear: 2026,
    motto: "Designed with purpose. Built for growth."
  },

  contact: {
    // Configurable WhatsApp numbers (International format without '+' or spaces for wa.me)
    whatsappPrimary: "2348095980779",
    whatsappSecondary: "2349033275701",
    // Formatted phone numbers for UI display
    phonePrimaryDisplay: "0809-598-0779",
    phoneSecondaryDisplay: "0903-327-5701",
    email: "Davfundantglobal@gmail.com",
    serviceModel: "Delivery and Pickup only",
    location: "Lagos, Nigeria",
    operatingHours: "Monday – Saturday: 8:00 AM – 7:00 PM"
  },

  socials: {
    // Replace placeholders with live URLs when available
    instagram: "[INSTAGRAM_URL]",
    facebook: "[FACEBOOK_URL]",
    tiktok: "[TIKTOK_URL]",
    whatsapp: "https://wa.me/2348095980779"
  },

  founder: {
    name: "[OWNER NAME]",
    role: "Founder & Creative Culinary Director",
    quote: "Every great brand starts with a passion worth sharing.",
    bio: "[FOUNDER BIO - Davfundant Foods was founded out of a deep dedication to culinary excellence, authentic flavor, and dependable service. Recognizing that many individuals and families struggle to find wholesome, freshly prepared meals amidst busy schedules, our founder set out to create a food brand where every meal is prepared with meticulous care, hygiene, and purpose. From our kitchen to your table, our commitment is simple: your complete satisfaction, every single time.]",
    image: "assets/images/founder-portrait.jpg"
  },

  storyTimeline: [
    {
      step: "01",
      period: "The Beginning",
      title: "Passion for Pure Flavors",
      description: "[How the idea started - Born from a genuine love for wholesome African cooking and an unwavering belief that nutritious, flavorful food should never be compromised for convenience.]"
    },
    {
      step: "02",
      period: "The Journey",
      title: "Perfecting The Standard",
      description: "[How the brand developed - Rigorous recipe development, sourcing the freshest local ingredients, perfecting signature seasoning blends, and establishing strict food-handling standards.]"
    },
    {
      step: "03",
      period: "Today",
      title: "Serving Quality Daily",
      description: "[What Davfundant Foods currently offers - Fulfilling daily delivery and pickup meal orders, crafting bespoke party trays, and delivering catering for private and corporate gatherings.]"
    },
    {
      step: "04",
      period: "The Future",
      title: "Growing With Purpose",
      description: "[Where the brand is going - Expanding kitchen facilities, introducing packaged artisanal condiments, and establishing Davfundant Foods as a benchmark for modern African culinary reliability.]"
    }
  ],

  whyChooseUs: [
    {
      id: "quality",
      title: "Quality First",
      description: "We pay meticulous attention to the fresh ingredients, clean preparation, and seasoning details that make every meal genuinely better.",
      icon: "shield-check"
    },
    {
      id: "care",
      title: "Made With Care",
      description: "Every order is approached fresh with individualized care, consistent portioning, and culinary passion from start to finish.",
      icon: "heart-handshake"
    },
    {
      id: "customer",
      title: "Customer Focused",
      description: "We believe exceptional food is only half the promise. Clear communication, timely delivery, and dependable service complete the experience.",
      icon: "sparkles"
    },
    {
      id: "growth",
      title: "Growing With Purpose",
      description: "Davfundant Foods is built to scale sustainably while fiercely protecting the culinary standards our customers rely upon.",
      icon: "trending-up"
    }
  ],

  orderSteps: [
    { step: 1, text: "Send a DM or message us on WhatsApp." },
    { step: 2, text: "State the food and portion you would like to get." },
    { step: 3, text: "Confirm your order details and delivery/pickup preferences." },
    { step: 4, text: "Make payment to secure and confirm your order." },
    { step: 5, text: "We freshly process, cook, and carefully package your order." },
    { step: 6, text: "Receive your prompt delivery or pick up on schedule." },
    { step: 7, text: "Enjoy your delicious meal and tag us in your post!" }
  ],

  galleryCategories: [
    { id: "all", label: "All Offerings" },
    { id: "signature", label: "Signature Dishes" },
    { id: "trays", label: "Party & Catering Trays" },
    { id: "grills", label: "Grills & Delicacies" },
    { id: "soups", label: "Traditional Soups" }
  ],

  galleryItems: [
    {
      id: "sig-jollof",
      title: "Davfundant Signature Jollof Feast",
      category: "signature",
      categoryLabel: "Signature Dish",
      tag: "Customer Favorite",
      shortDesc: "Aromatic smoky firewood-style party Jollof rice served with tender glazed grilled chicken quarter, sweet caramelized fried plantains (dodo), and fresh herbs.",
      detailedDesc: "Our hallmark party Jollof rice is cooked slowly with sweet bell peppers, ripe tomatoes, scotch bonnet, and aromatic Nigerian herbs to produce that authentic, irresistible smoky flavor. Paired with thoroughly seasoned, oven-grilled golden chicken and sweet dodo plantains.",
      image: "assets/images/hero-jollof.jpg",
      isFeatured: true,
      featuredHighlight: "Smoky Firewood Aroma & Glazed Grilled Chicken",
      options: ["Standard Pack", "Double Protein Feast", "Family Sharing Bowl"]
    },
    {
      id: "sig-ofada",
      title: "Gourmet Ofada Rice & Designer Ayamase",
      category: "signature",
      categoryLabel: "Signature Dish",
      tag: "Chef Special",
      shortDesc: "Authentic short-grain unpolished Ofada rice topped with rich green bleached-oil Ayamase designer pepper sauce, assorted meats, and boiled egg.",
      detailedDesc: "Hand-sorted unpolished fragrant Ofada rice served alongside our traditional green Ayamase sauce. Cooked with fermented locust beans (iru), green scotch bonnets, bleached palm oil, boiled eggs, and savory chopped assorted beef and tripe.",
      image: "assets/images/ofada-ayamase.jpg",
      isFeatured: true,
      featuredHighlight: "Traditional Bleached Palm Oil & Iru Infusion",
      options: ["Solo Gourmet Pack", "Double Egg & Meat Platter", "Party Bowl"]
    },
    {
      id: "grill-asun",
      title: "Fire-Roasted Spicy Asun & Suya Grills",
      category: "grills",
      categoryLabel: "Grills & Delicacies",
      tag: "Hot & Spicy",
      shortDesc: "Tender bite-sized grilled goat meat fire-roasted to charred perfection and tossed in spicy crushed habaneros, sweet red onions, and bell peppers.",
      detailedDesc: "Authentic Nigerian street-style Asun crafted from young goat meat, slow-smoked over coals until tender with a crispy char, then wok-tossed in coarsely blended fresh scotch bonnet peppers, rings of sweet red onions, and indigenous spices.",
      image: "assets/images/asun-peppered.jpg",
      isFeatured: true,
      featuredHighlight: "Charcoal-Roasted Tender Goat Meat & Crushed Peppers",
      options: ["Small Platter", "Medium Feast Board", "Party Tray"]
    },
    {
      id: "trays-chops",
      title: "Artisanal Party Small Chops Platter",
      category: "trays",
      categoryLabel: "Party & Catering Trays",
      tag: "Event Essential",
      shortDesc: "Golden fluffy sweet puff-puff, crispy triangular beef samosas, savory spring rolls, and peppered gizzard skewers with dipping sauce.",
      detailedDesc: "The ultimate Nigerian party appetizer collection, prepared freshly for events, board meetings, and weekend get-togethers. Includes light-as-air golden puff-puff, crunchy minced-beef samosas, golden spring rolls, and spiced gizzard skewers.",
      image: "assets/images/small-chops.jpg",
      isFeatured: false,
      options: ["Mini Snack Platter (10-15 pcs)", "Celebration Box (30-40 pcs)", "Event Catering Crate (100+ pcs)"]
    },
    {
      id: "soup-egusi",
      title: "Rich Traditional Egusi & Swallow",
      category: "soups",
      categoryLabel: "Traditional Soups",
      tag: "Hearty Classic",
      shortDesc: "Rich melon seed soup prepared with bitterleaf and spinach, loaded with tender beef cuts, smoked stockfish, and smooth pounded yam.",
      detailedDesc: "Slow-cooked hand-ground melon seeds fried in rich palm oil, simmered with dried catfish, beef cuts, tender tripe, and leafy greens. Served hot with smoothly molded pounded yam, eba, or wheat swallow.",
      image: "assets/images/egusi-soup.jpg",
      isFeatured: false,
      options: ["Standard Bowl with Pounded Yam", "Large Assorted Meat Bowl", "Family Litre Bowl (2L / 4L)"]
    },
    {
      id: "trays-catering",
      title: "Grand Celebration Catering & Buffet Spread",
      category: "trays",
      categoryLabel: "Party & Catering Trays",
      tag: "Catering",
      shortDesc: "Complete hot catering trays and full-service banquet setup for birthdays, weddings, anniversaries, corporate luncheons, and family milestones.",
      detailedDesc: "Turn your event into a culinary triumph with Davfundant Foods full catering spread. We provide piping hot stainless steel chafing dishes filled with party Jollof, fried rice, signature grills, assorted proteins, and garden salads with coordinated delivery.",
      image: "assets/images/catering-spread.jpg",
      isFeatured: false,
      options: ["50-Guest Package", "100-Guest Celebration", "Custom Bespoke Event"]
    }
  ],

  testimonials: [
    {
      id: 1,
      name: "[CUSTOMER NAME 1]",
      tag: "Verified Order",
      rating: 5,
      comment: "[TESTIMONIAL 1 - 'The Jollof rice and grilled chicken from Davfundant Foods was sensational! The smoky flavor was on point and delivery was right on time. Highly recommended for anyone who values real quality.']",
      dish: "Signature Jollof Feast"
    },
    {
      id: 2,
      name: "[CUSTOMER NAME 2]",
      tag: "Event Catering",
      rating: 5,
      comment: "[TESTIMONIAL 2 - 'We ordered the Ofada rice and party small chops for our family gathering. Every single guest praised the taste and hygiene. Clean, professional, and delicious!']",
      dish: "Ofada Rice & Small Chops"
    },
    {
      id: 3,
      name: "[CUSTOMER NAME 3]",
      tag: "Regular Customer",
      rating: 5,
      comment: "[TESTIMONIAL 3 - 'Davfundant Foods makes busy weekdays so much easier. Ordering on WhatsApp was seamless, the food arrived steaming hot, and the peppered Asun is the best I have had in Lagos.']",
      dish: "Spicy Asun Grills"
    }
  ],

  /**
   * Generates an encoded WhatsApp ordering URL
   * @param {string} customMessage - Pre-filled order message
   * @returns {string} WhatsApp wa.me URL
   */
  getWhatsAppUrl: function(customMessage) {
    const phone = this.contact.whatsappPrimary || "2348095980779";
    const defaultMsg = "Hello Davfundant Foods, I would like to make an enquiry / place an order.";
    const text = encodeURIComponent(customMessage || defaultMsg);
    return `https://wa.me/${phone}?text=${text}`;
  }
};

// Export to window for vanilla browser script usage
window.BRAND_CONFIG = BRAND_CONFIG;

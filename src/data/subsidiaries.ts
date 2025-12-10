export interface SubsidiaryData {
  name: string;
  slug: string;
  tagline: string;
  description: string;
  heroDescription: string;
  services: string[];
  targetAudience: string;
  vision: string;
  mission: string;
  contact: {
    email: string;
    phone: string;
    address: string;
  };
  features: {
    title: string;
    description: string;
  }[];
  color: string;
}

export const subsidiariesData: Record<string, SubsidiaryData> = {
  "starlog-investment": {
    name: "Starlog Investment Ltd",
    slug: "starlog-investment",
    tagline: "Your Partner in Wealth Creation",
    description: "Starlog Investment Ltd is a premier financial services company offering comprehensive investment solutions, portfolio management, and trading services designed to help individuals and institutions achieve their financial goals.",
    heroDescription: "Leading the way in financial excellence with innovative investment strategies and personalized wealth management solutions.",
    services: [
      "Portfolio Management & Advisory",
      "Equity Trading & Analysis",
      "Fixed Income Investments",
      "Alternative Investment Strategies",
      "Retirement Planning Solutions",
      "Risk Assessment & Management",
      "Corporate Investment Advisory",
      "Wealth Preservation Strategies",
    ],
    targetAudience: "Individual investors, high-net-worth individuals, institutional investors, pension funds, and corporations seeking strategic investment partnerships.",
    vision: "To be Sri Lanka's most trusted investment partner, creating sustainable wealth and financial security for generations.",
    mission: "To deliver exceptional investment returns through innovative strategies, rigorous research, and unwavering commitment to our clients' financial success.",
    contact: {
      email: "invest@starloginvestment.com",
      phone: "+94 11 234 5679",
      address: "Tower A, Financial Square, Colombo 01, Sri Lanka",
    },
    features: [
      { title: "Expert Advisory Team", description: "Our team of certified financial advisors brings decades of combined experience in global markets." },
      { title: "Cutting-Edge Technology", description: "State-of-the-art trading platforms and real-time market analysis tools." },
      { title: "Diversified Portfolio Options", description: "Access to a wide range of investment vehicles across asset classes." },
      { title: "Transparent Reporting", description: "Regular, detailed reports on portfolio performance and market insights." },
    ],
    color: "from-blue-500 to-indigo-600",
  },
  "starlog-tradings": {
    name: "Starlog Tradings",
    slug: "starlog-tradings",
    tagline: "Connecting Markets, Creating Value",
    description: "Starlog Tradings is a dynamic trading company operating across diverse product categories, bridging global supply chains with local markets through efficient operations and strategic partnerships.",
    heroDescription: "Your trusted trading partner for quality products across multiple categories with global reach and local expertise.",
    services: [
      "Import & Export Services",
      "Wholesale Distribution",
      "Commodity Trading",
      "Industrial Supplies",
      "Consumer Goods Distribution",
      "Agricultural Products Trading",
      "Electronics & Technology Products",
      "Supply Chain Solutions",
    ],
    targetAudience: "Retailers, wholesalers, manufacturers, government agencies, and businesses seeking reliable trading partners for quality products.",
    vision: "To become the leading trading company in South Asia, known for reliability, quality, and innovation in every transaction.",
    mission: "To connect global markets with local demands through ethical trading practices, quality assurance, and exceptional customer service.",
    contact: {
      email: "trade@starlogtradings.com",
      phone: "+94 11 234 5680",
      address: "Trade Center, Port City Road, Colombo 02, Sri Lanka",
    },
    features: [
      { title: "Global Sourcing Network", description: "Partnerships with suppliers across Asia, Europe, and the Americas." },
      { title: "Quality Assurance", description: "Rigorous quality control processes for all products." },
      { title: "Competitive Pricing", description: "Volume-based pricing and flexible payment terms." },
      { title: "Logistics Support", description: "End-to-end logistics and customs clearance assistance." },
    ],
    color: "from-purple-500 to-violet-600",
  },
  "starlog-international": {
    name: "Starlog International Pvt Ltd",
    slug: "starlog-international",
    tagline: "Discover the World with Us",
    description: "Starlog International Pvt Ltd is an award-winning travel and tourism company offering curated travel experiences for both local and international travelers, from adventure expeditions to luxury escapes.",
    heroDescription: "Creating unforgettable travel experiences that inspire, connect, and transform lives through exceptional tourism services.",
    services: [
      "Customized Tour Packages",
      "Corporate Travel Management",
      "Adventure & Eco Tourism",
      "Luxury Travel Experiences",
      "MICE (Meetings, Incentives, Conferences, Exhibitions)",
      "Visa & Documentation Services",
      "Hotel & Resort Bookings",
      "Airport Transfers & Transportation",
    ],
    targetAudience: "Individual travelers, families, corporate groups, travel agencies, and international tourists seeking authentic Sri Lankan experiences.",
    vision: "To position Sri Lanka as a premier global tourism destination while delivering world-class travel experiences.",
    mission: "To exceed traveler expectations through personalized service, local expertise, and sustainable tourism practices.",
    contact: {
      email: "travel@starloginternational.com",
      phone: "+94 11 234 5681",
      address: "Tourism House, Galle Face, Colombo 03, Sri Lanka",
    },
    features: [
      { title: "24/7 Travel Support", description: "Round-the-clock assistance for all your travel needs." },
      { title: "Local Expert Guides", description: "Knowledgeable guides with deep cultural understanding." },
      { title: "Sustainable Tourism", description: "Eco-friendly practices and community-focused tourism." },
      { title: "Flexible Bookings", description: "Easy modifications and hassle-free cancellation policies." },
    ],
    color: "from-cyan-500 to-teal-600",
  },
  "sm-gem-jewellery": {
    name: "SM Gem & Jewellery",
    slug: "sm-gem-jewellery",
    tagline: "Where Nature Meets Artistry",
    description: "SM Gem & Jewellery specializes in the mining, processing, and crafting of precious gemstones into exquisite jewelry pieces, carrying forward Sri Lanka's rich heritage in the gem industry.",
    heroDescription: "Exquisite gemstones and jewelry crafted with precision, passion, and a commitment to ethical sourcing and timeless elegance.",
    services: [
      "Gemstone Mining & Extraction",
      "Gem Cutting & Polishing",
      "Custom Jewelry Design",
      "Wholesale Gem Trading",
      "Jewelry Retail & Export",
      "Gemstone Certification",
      "Estate Jewelry Evaluation",
      "Corporate Gifting Solutions",
    ],
    targetAudience: "Jewelry retailers, collectors, international gem traders, luxury boutiques, and individuals seeking authentic Ceylon gemstones.",
    vision: "To be the world's most trusted source for authentic Ceylon gemstones, preserving our heritage while embracing modern craftsmanship.",
    mission: "To deliver the finest gemstones and jewelry through ethical mining, expert craftsmanship, and transparent business practices.",
    contact: {
      email: "gems@smgemjewellery.com",
      phone: "+94 11 234 5682",
      address: "Gem Arcade, Ratnapura Road, Colombo 05, Sri Lanka",
    },
    features: [
      { title: "Certified Authenticity", description: "All gemstones come with internationally recognized certificates." },
      { title: "Ethical Mining", description: "Sustainable and responsible mining practices." },
      { title: "Master Craftsmen", description: "Skilled artisans with generations of expertise." },
      { title: "Global Shipping", description: "Secure worldwide delivery with full insurance." },
    ],
    color: "from-pink-500 to-rose-600",
  },
  "starlog-engineering": {
    name: "Starlog Engineering Construction",
    slug: "starlog-engineering",
    tagline: "Building Tomorrow's Landmarks",
    description: "Starlog Engineering Construction is a full-service construction and engineering firm delivering landmark projects with precision, innovation, and an unwavering commitment to quality and safety.",
    heroDescription: "Transforming visions into reality through innovative engineering solutions and world-class construction expertise.",
    services: [
      "Commercial Building Construction",
      "Residential Development",
      "Industrial Facility Construction",
      "Infrastructure Projects",
      "Project Management & Consulting",
      "Renovation & Restoration",
      "Green Building Solutions",
      "MEP Engineering Services",
    ],
    targetAudience: "Property developers, government agencies, corporations, industrial clients, and private individuals seeking construction services.",
    vision: "To be the most respected construction company in the region, known for delivering projects that stand the test of time.",
    mission: "To construct superior structures through technical excellence, safety leadership, and sustainable building practices.",
    contact: {
      email: "build@starlogengineering.com",
      phone: "+94 11 234 5683",
      address: "Construction Hub, Industrial Zone, Colombo 15, Sri Lanka",
    },
    features: [
      { title: "ISO Certified Quality", description: "Rigorous quality management systems in place." },
      { title: "Safety First Culture", description: "Industry-leading safety records and protocols." },
      { title: "On-Time Delivery", description: "Proven track record of meeting project deadlines." },
      { title: "Innovative Solutions", description: "Latest construction technologies and methods." },
    ],
    color: "from-orange-500 to-amber-600",
  },
  "farmex-green-world": {
    name: "Farmex Green World Pvt Ltd",
    slug: "farmex-green-world",
    tagline: "Growing Sustainability",
    description: "Farmex Green World Pvt Ltd is a sustainable forestry and agriculture enterprise specializing in the cultivation of premium hardwoods including mahogany, teak, sandalwood, and the precious agarwood.",
    heroDescription: "Pioneering sustainable forestry with premium timber cultivation while preserving our natural heritage for future generations.",
    services: [
      "Premium Hardwood Cultivation",
      "Agarwood Plantation & Processing",
      "Sustainable Timber Harvesting",
      "Reforestation Projects",
      "Organic Agriculture",
      "Land Development Services",
      "Forestry Consulting",
      "Carbon Credit Programs",
    ],
    targetAudience: "Timber traders, furniture manufacturers, investors in sustainable forestry, organic product buyers, and environmental organizations.",
    vision: "To lead the sustainable forestry movement in South Asia, creating environmental and economic value through responsible cultivation.",
    mission: "To cultivate premium timber and agricultural products while restoring forests, supporting communities, and combating climate change.",
    contact: {
      email: "grow@farmexgreenworld.com",
      phone: "+94 11 234 5684",
      address: "Green Tower, Agricultural Zone, Kurunegala, Sri Lanka",
    },
    features: [
      { title: "FSC Certified Practices", description: "Internationally certified sustainable forestry." },
      { title: "Premium Species", description: "Mahogany, teak, sandalwood, and agarwood cultivation." },
      { title: "Investment Programs", description: "Attractive returns through timber investment schemes." },
      { title: "Environmental Impact", description: "Carbon-positive operations and biodiversity conservation." },
    ],
    color: "from-green-500 to-emerald-600",
  },
  "transmisi": {
    name: "Transmisi Pvt Ltd",
    slug: "transmisi",
    tagline: "Delivering Excellence, Every Mile",
    description: "Transmisi Pvt Ltd provides end-to-end logistics solutions covering first-mile to last-mile delivery, warehouse management, and comprehensive supply chain optimization services nationwide.",
    heroDescription: "Your complete logistics partner with nationwide coverage, real-time tracking, and commitment to timely, safe deliveries.",
    services: [
      "First Mile Collection",
      "Last Mile Delivery",
      "Warehouse Management",
      "Freight Forwarding",
      "E-commerce Logistics",
      "Cold Chain Solutions",
      "Distribution Services",
      "Supply Chain Consulting",
    ],
    targetAudience: "E-commerce businesses, retailers, manufacturers, pharmaceutical companies, and any organization requiring reliable logistics services.",
    vision: "To be the backbone of Sri Lanka's logistics infrastructure, enabling seamless commerce through reliable delivery solutions.",
    mission: "To revolutionize logistics through technology, operational excellence, and a customer-first approach in every delivery.",
    contact: {
      email: "logistics@transmisi.com",
      phone: "+94 11 234 5685",
      address: "Logistics Hub, Peliyagoda Industrial Zone, Sri Lanka",
    },
    features: [
      { title: "Real-Time Tracking", description: "GPS-enabled tracking for complete shipment visibility." },
      { title: "Nationwide Network", description: "Coverage across all 25 districts in Sri Lanka." },
      { title: "Same-Day Delivery", description: "Express delivery options for urgent shipments." },
      { title: "Secure Handling", description: "Trained staff and secure facilities for all goods." },
    ],
    color: "from-slate-500 to-zinc-600",
  },
};

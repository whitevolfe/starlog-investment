import { SubsidiaryCard } from "./SubsidiaryCard";
import { TrendingUp, ShoppingBag, Plane, Diamond, Hammer, Trees, Truck } from "lucide-react";

const subsidiaries = [
  {
    name: "Starlog Investment Ltd",
    slug: "starlog-investment",
    description: "Premier investment solutions offering portfolio management, trading services, and wealth growth strategies for individual and institutional investors.",
    icon: TrendingUp,
    color: "from-blue-500 to-indigo-600",
  },
  {
    name: "Starlog Tradings",
    slug: "starlog-tradings",
    description: "Comprehensive trading operations across diverse product categories, connecting global markets with local demands through efficient supply chains.",
    icon: ShoppingBag,
    color: "from-purple-500 to-violet-600",
  },
  {
    name: "Starlog International Pvt Ltd",
    slug: "starlog-international",
    description: "Award-winning travel and tourism services offering curated experiences for local and international travelers, from adventure to luxury escapes.",
    icon: Plane,
    color: "from-cyan-500 to-teal-600",
  },
  {
    name: "SM Gem & Jewellery",
    slug: "sm-gem-jewellery",
    description: "Exquisite gemstone mining and jewelry craftsmanship, sourcing precious stones ethically and creating timeless pieces of exceptional quality.",
    icon: Diamond,
    color: "from-pink-500 to-rose-600",
  },
  {
    name: "Starlog Engineering Construction",
    slug: "starlog-engineering",
    description: "Full-service construction and engineering firm delivering landmark projects with precision, innovation, and unwavering commitment to safety.",
    icon: Hammer,
    color: "from-orange-500 to-amber-600",
  },
  {
    name: "Farmex Green World Pvt Ltd",
    slug: "farmex-green-world",
    description: "Sustainable forestry and agriculture enterprise cultivating premium hardwoods including mahogany, teak, sandalwood, and agarwood.",
    icon: Trees,
    color: "from-green-500 to-emerald-600",
  },
  {
    name: "Transmisi Pvt Ltd",
    slug: "transmisi",
    description: "End-to-end logistics solutions covering first-mile to last-mile delivery, warehouse management, and supply chain optimization nationwide.",
    icon: Truck,
    color: "from-slate-500 to-zinc-600",
  },
];

export const SubsidiariesSection = () => {
  return (
    <section className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
            Our Portfolio
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Subsidiary <span className="text-gradient-gold">Companies</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Discover our diverse portfolio of companies, each a leader in their respective industry, 
            working together to create value and drive growth.
          </p>
        </div>

        {/* Subsidiaries Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {subsidiaries.map((subsidiary, index) => (
            <SubsidiaryCard key={subsidiary.slug} {...subsidiary} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

import { useState } from "react";
import { WA_LINK, cn } from "./common";

type Item = {
  name: string;
  desc: string;
  price: string;
  badge?: "BESTSELLER" | "NEW" | "CHEF'S PICK";
  grad: string;
  emoji: string;
};

type Category = {
  key: string;
  label: string;
  items: Item[];
};

const CATEGORIES: Category[] = [
  {
    key: "coffee",
    label: "Coffee & Drinks",
    items: [
      { name: "Classic Espresso", desc: "Bold, rich crema, single-origin Arabica.", price: "₹180", badge: "BESTSELLER", grad: "grad-coffee", emoji: "☕" },
      { name: "Cappuccino", desc: "Silky microfoam, cocoa dusted.", price: "₹240", grad: "grad-latte", emoji: "🫘" },
      { name: "Signature Cold Brew", desc: "24-hour steep, smooth & chocolatey.", price: "₹280", badge: "BESTSELLER", grad: "grad-coffee", emoji: "🧊" },
      { name: "Matcha Latte", desc: "Ceremonial grade, lightly sweetened.", price: "₹320", badge: "NEW", grad: "grad-warm", emoji: "🍵" },
      { name: "Mango Smoothie", desc: "Alphonso mango, yogurt, honey.", price: "₹260", grad: "grad-dessert", emoji: "🥭" },
      { name: "Masala Chai", desc: "Cardamom, ginger, slow-brewed.", price: "₹160", grad: "grad-food", emoji: "🍂" },
    ],
  },
  {
    key: "food",
    label: "Food & Snacks",
    items: [
      { name: "Avocado Toast", desc: "Sourdough, smashed avo, chili flakes.", price: "₹380", badge: "BESTSELLER", grad: "grad-food", emoji: "🥑" },
      { name: "Grilled Chicken Sandwich", desc: "Herb chicken, cheddar, caramelized onion.", price: "₹420", grad: "grad-warm", emoji: "🥪" },
      { name: "Margherita Pizza", desc: "San Marzano, fior di latte, basil.", price: "₹520", grad: "grad-dessert", emoji: "🍕" },
      { name: "Pasta Arrabbiata", desc: "Penne, spicy tomato, parmesan.", price: "₹480", grad: "grad-food", emoji: "🍝" },
      { name: "Loaded Fries", desc: "Crispy fries, cheese sauce, bacon bits.", price: "₹340", badge: "CHEF'S PICK", grad: "grad-warm", emoji: "🍟" },
      { name: "Eggs Benedict", desc: "Poached eggs, hollandaise, English muffin.", price: "₹460", grad: "grad-latte", emoji: "🍳" },
    ],
  },
  {
    key: "desserts",
    label: "Desserts",
    items: [
      { name: "Belgian Waffle", desc: "Crisp waffle, maple syrup, vanilla ice cream.", price: "₹320", badge: "BESTSELLER", grad: "grad-dessert", emoji: "🧇" },
      { name: "Classic Tiramisu", desc: "Espresso-soaked ladyfingers, mascarpone.", price: "₹360", grad: "grad-coffee", emoji: "🍰" },
      { name: "Chocolate Lava Cake", desc: "Warm dark chocolate, molten center.", price: "₹340", badge: "CHEF'S PICK", grad: "grad-dessert", emoji: "🍫" },
      { name: "New York Cheesecake", desc: "Creamy, berry compote, graham crust.", price: "₹380", grad: "grad-latte", emoji: "🍮" },
      { name: "Brownie Sundae", desc: "Fudgy brownie, two scoops, hot fudge.", price: "₹360", badge: "NEW", grad: "grad-dessert", emoji: "🍨" },
      { name: "Crème Brûlée", desc: "Vanilla bean custard, caramelized sugar.", price: "₹340", grad: "grad-warm", emoji: "🥄" },
    ],
  },
];

function Badge({ kind }: { kind: Item["badge"] }) {
  if (!kind) return null;
  const label =
    kind === "BESTSELLER" ? "★ BESTSELLER" : kind === "NEW" ? "✦ NEW" : "♨ CHEF'S PICK";
  return (
    <span className="absolute top-3 left-3 bg-gold text-espresso text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full shadow-md">
      {label}
    </span>
  );
}

export default function Menu() {
  const [active, setActive] = useState("coffee");
  const current = CATEGORIES.find((c) => c.key === active)!;

  return (
    <section id="menu" className="relative bg-cream noise-bg py-20 md:py-28 px-6">
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center reveal">
          <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-gold">
            Our Menu
          </p>
          <h2
            className="mt-4 font-[family-name:var(--font-display)] font-bold text-espresso leading-[1.05]"
            style={{ fontSize: "clamp(36px, 4vw, 60px)" }}
          >
            Something For{" "}
            <span className="italic text-gold">Every Craving</span>
          </h2>
          <p className="mt-5 text-muted max-w-xl mx-auto leading-relaxed">
            Handcrafted coffee, chef-made plates, and sweet little indulgences — made fresh, all day.
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-10 md:mt-14 flex flex-wrap justify-center gap-2 md:gap-4 reveal">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              onClick={() => setActive(c.key)}
              className={cn(
                "tab-underline px-4 md:px-6 py-3 text-sm md:text-base font-semibold transition-colors",
                active === c.key ? "active text-espresso" : "text-muted hover:text-espresso"
              )}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div
          key={active}
          className="menu-fade mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {current.items.map((item) => (
            <article
              key={item.name}
              className="lift bg-card rounded-2xl overflow-hidden shadow-[0_8px_24px_-16px_rgba(44,26,14,0.25)] border border-warm-border group"
            >
              <div className={`relative h-44 md:h-52 ${item.grad} overflow-hidden`}>
                <Badge kind={item.badge} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl md:text-7xl drop-shadow-lg group-hover:scale-110 transition-transform duration-500">
                    {item.emoji}
                  </span>
                </div>
                <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="absolute bottom-3 right-3 font-[family-name:var(--font-mono)] text-cream text-sm tracking-wider">
                  {item.name}
                </div>
              </div>

              <div className="p-5 md:p-6">
                <h3 className="font-semibold text-espresso text-lg">{item.name}</h3>
                <p className="mt-1.5 text-sm text-muted italic">{item.desc}</p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-espresso text-base font-semibold tracking-wider">
                    {item.price}
                  </span>
                  <a
                    href={WA_LINK}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-semibold text-gold hover:text-amber transition-colors inline-flex items-center gap-1"
                  >
                    Add to Order
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12 reveal">
          <a
            href={WA_LINK}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-base md:text-lg font-semibold text-gold hover:text-amber transition-colors"
          >
            View Full Menu
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

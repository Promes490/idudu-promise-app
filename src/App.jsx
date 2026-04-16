import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import FilterBar from "./components/FilterBar";
import Footer from "./components/Footer";
import "./App.css";

const products = [
  { id: 1, emoji: "⌚", category: "Wearables", name: "Onyx Watch Pro", description: "Ultra-thin sapphire glass face. 14-day battery. Built for those who move fast.", price: 349, badge: "New Drop" },
  { id: 2, emoji: "🎧", category: "Audio",     name: "Arc Headphones",  description: "40-hour playtime. Active noise cancellation. Premium memory foam cushions.",  price: 189, badge: null },
  { id: 3, emoji: "💻", category: "Tech",      name: "Laptop Stand",    description: "Aircraft-grade aluminium. Adjustable angle. Fits all 13–16\" laptops.",         price: 79,  badge: "Best Seller" },
  { id: 4, emoji: "🖊️", category: "Lifestyle", name: "Minimal Desk Set",description: "Walnut wood. Brass accents. Makes every session feel intentional.",             price: 129, badge: null },
  { id: 5, emoji: "📱", category: "Tech",      name: "MagSafe Pad X",   description: "15W fast wireless charging. Clean circular design. Works with all Qi devices.", price: 59,  badge: null },
  { id: 6, emoji: "🕯️", category: "Limited",   name: "Black Amber Candle", description: "Hand-poured soy wax. 60-hour burn. Turns any room into a sanctuary.",       price: 45,  badge: "Limited" },
];

function App() {
  const [activeFilter, setActiveFilter] = useState("All");
  const storeName = import.meta.env.VITE_STORE_NAME || "VAULT";

  const filtered = activeFilter === "All"
    ? products
    : products.filter((p) => p.category === activeFilter);

  return (
    <div>
      <Navbar storeName={storeName} cartCount={0} />

      <section style={{ padding: "5rem 2.5rem 3rem", display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderBottom: "0.5px solid #1f1f1f" }}>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(2.8rem, 6vw, 4.5rem)", lineHeight: 0.95, letterSpacing: "-0.04em" }}>
          Curated<br /><span style={{ color: "#c8f060" }}>Essentials</span><br />for You
        </h1>
        <p style={{ fontSize: "0.85rem", color: "#555", textAlign: "right", maxWidth: "220px", lineHeight: 1.6 }}>
          Minimal objects.<br />Maximum impact.<br />Delivered to your door.
        </p>
      </section>

      <FilterBar onFilter={setActiveFilter} />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1px", background: "#1a1a1a", margin: "0 2.5rem", borderRadius: "16px", overflow: "hidden", border: "0.5px solid #1a1a1a" }}>
        {filtered.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>

      <Footer storeName={storeName} />
    </div>
  );
}

export default App;
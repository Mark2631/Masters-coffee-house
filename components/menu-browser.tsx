"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { categories, formatKES, products, type MenuCategory, type Product } from "@/lib/data";
import { useStore } from "@/components/store-provider";

function MenuCard({ product }: { product: Product }) {
  const { addItem } = useStore();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(product.id);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  }

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 640px) 48vw, (max-width: 1000px) 32vw, 24vw" className="product-image" />
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <span className="product-image-index">M / {product.id.slice(0, 2).toUpperCase()}</span>
      </div>
      <div className="product-card-content">
        <div className="product-meta"><span>{product.category}</span><span className="product-meta-line" /><span>DEMO PRICE</span></div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-card-bottom">
          <span className="product-price">{formatKES(product.price)}</span>
          <button className="add-button" type="button" onClick={handleAdd} aria-label={"Add " + product.name + " to basket"}>
            {added ? "Added ✓" : "Add to bag +"}
          </button>
        </div>
      </div>
    </article>
  );
}

export function MenuBrowser({ compact = false, initialCategory = "All" }: { compact?: boolean; initialCategory?: MenuCategory | "All" }) {
  const [category, setCategory] = useState<MenuCategory | "All">(initialCategory);
  const [search, setSearch] = useState("");
  const visibleProducts = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();
    return products.filter((product) => {
      const categoryMatch = category === "All" || product.category === category;
      const searchMatch = !searchTerm || (product.name + " " + product.description + " " + product.category).toLowerCase().includes(searchTerm);
      return categoryMatch && searchMatch;
    }).slice(0, compact ? 6 : products.length);
  }, [category, search, compact]);

  return (
    <div className="menu-browser">
      <div className="menu-browser-tools">
        <div className="category-tabs" role="group" aria-label="Filter menu by category">
          {categories.map((item) => (
            <button key={item.name} type="button" className={category === item.name ? "category-tab is-selected" : "category-tab"} onClick={() => setCategory(item.name)} aria-pressed={category === item.name}>{item.name}</button>
          ))}
        </div>
        {!compact && (
          <label className="menu-search">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find something you love" aria-label="Search menu" />
          </label>
        )}
      </div>
      <div className="product-grid">
        {visibleProducts.map((product) => <MenuCard key={product.id} product={product} />)}
      </div>
      {visibleProducts.length === 0 && <div className="empty-search"><strong>No matches yet.</strong><span>Try another dish or choose a different category.</span></div>}
      {compact && <div className="menu-browser-more"><Link href="/menu" className="button button-outline">Explore the full menu <span>↗</span></Link></div>}
      <p className="demo-price-note">Demo catalogue for presentation. Prices and product availability are illustrative, not Master's confirmed live menu. The Meru team confirms the final price before accepting an order.</p>
    </div>
  );
}

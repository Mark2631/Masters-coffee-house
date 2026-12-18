import type { Metadata } from "next";
import { MenuBrowser } from "@/components/menu-browser";
import { categories, type MenuCategory } from "@/lib/data";

export const metadata: Metadata = {
  title: "The Menu",
  description: "Explore coffee, bakery, cakes, drinks and kitchen favourites at Master's Coffee House & Bakery, Meru."
};

const validCategory = (value?: string): MenuCategory | "All" => {
  if (!value) return "All";
  return categories.some((item) => item.name === value) ? value as MenuCategory : "All";
};

export default async function MenuPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const params = await searchParams;
  const initialCategory = validCategory(params.category);

  return (
    <div className="inner-page">
      <section className="inner-hero inner-hero-menu">
        <div className="page-container">
          <span className="eyebrow"><i /> GOOD THINGS FOR THE TABLE</span>
          <h1>Something for<br /><em>every appetite.</em></h1>
          <p>From the first coffee to the last slice. Explore the menu, add your favourites to your bag and send your order to the Meru team.</p>
          <div className="inner-hero-meta"><span>COFFEE</span><i /> <span>BAKERY</span><i /> <span>KITCHEN</span><i /> <span>CAKES</span></div>
        </div>
      </section>
      <section className="page-container menu-page-content section-pad">
        <div className="menu-page-heading"><div><span className="eyebrow"><i /> THE MASTER'S MENU</span><h2>Find your <em>favourite.</em></h2></div><p>Sample catalogue and indicative demo pricing for this presentation. Please confirm the current menu and actual prices with the café.</p></div>
        <MenuBrowser initialCategory={initialCategory} />
      </section>
    </div>
  );
}

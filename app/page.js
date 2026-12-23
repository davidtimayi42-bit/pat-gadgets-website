
"use client";

import { useMemo, useState } from "react";

const products = [
  { id: 1, name: "Smartphones", category: "Phones", icon: "📱", description: "Explore the latest smartphones." },
  { id: 2, name: "Premium Laptops", category: "Laptops", icon: "💻", description: "Devices for work and creativity." },
  { id: 3, name: "Tablets", category: "Tablets", icon: "📲", description: "Portable productivity and entertainment." },
  { id: 4, name: "Smartwatches", category: "Smartwatches", icon: "⌚", description: "Smart wearable technology." },
  { id: 5, name: "Audio Accessories", category: "Accessories", icon: "🎧", description: "Headphones, earbuds and speakers." },
  { id: 6, name: "Gaming Gear", category: "Gaming", icon: "🎮", description: "Gaming devices and accessories." },
  { id: 7, name: "Other Electronics", category: "Other", icon: "🔌", description: "More useful technology and gadgets." }
];

const categories = [
  "All", "Phones", "Laptops", "Tablets",
  "Smartwatches", "Accessories", "Gaming", "Other"
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        category === "All" || product.category === category;
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  function addToCart(product) {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
  }

  function removeFromCart(id) {
    setCart((current) => current.filter((item) => item.id !== id));
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const orderMessage = encodeURIComponent(
    "Hello PAT GADGETS! I would like to enquire about these items:\n\n" +
    cart.map((item) => `${item.name} - Quantity: ${item.quantity}`).join("\n") +
    "\n\nPlease confirm availability and prices."
  );

  return (
    <>
      <header className="site-header">
        <div className="container nav">
          <a className="brand" href="#">PAT <span>GADGETS.</span></a>
          <nav>
            <a href="#home">Home</a>
            <a href="#products">Products</a>
            <a href="#about">About</a>
          </nav>
          <button className="cart-button" onClick={() => setShowCart(!showCart)}>
            🛒 Cart ({cartCount})
          </button>
        </div>
      </header>

      {showCart && (
        <aside className="cart-panel">
          <div className="cart-heading">
            <h2>Your cart</h2>
            <button onClick={() => setShowCart(false)}>✕</button>
          </div>
          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <>
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <span>{item.icon} {item.name} × {item.quantity}</span>
                  <button onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
              ))}
              <a
                className="primary-button full-button"
                href={`https://wa.me/2348104513774?text=${orderMessage}`}
                target="_blank"
                rel="noreferrer"
              >
                Send order on WhatsApp
              </a>
            </>
          )}
        </aside>
      )}

      <main>
        <section className="hero" id="home">
          <div className="container hero-content">
            <div>
              <span className="eyebrow">YOUR TRUSTED GADGET PLUG</span>
              <h1>Technology that makes life <span>better.</span></h1>
              <p>
                Discover phones, laptops, tablets, gaming gear and
                everyday tech essentials with PAT GADGETS.
              </p>
              <a className="primary-button" href="#products">Explore products →</a>
            </div>
            <div className="hero-art">
              <div className="hero-emoji">📱</div>
              <span>SMART TECH. SMART LIVING.</span>
            </div>
          </div>
        </section>

        <section className="container products-section" id="products">
          <span className="eyebrow">EXPLORE OUR COLLECTION</span>
          <h2>Find your next gadget.</h2>
          <p className="muted">
            Browse our product categories and enquire about current availability.
          </p>

          <input
            className="search"
            type="search"
            placeholder="Search gadgets or categories..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <div className="filters">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "filter active" : "filter"}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-icon">{product.icon}</div>
                <span className="product-category">{product.category}</span>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <strong>Price on enquiry</strong>
                <button
                  className="primary-button add-button"
                  onClick={() => addToCart(product)}
                >
                  Add to cart
                </button>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <p className="empty-message">No matching products found.</p>
          )}
        </section>

        <section className="why-section" id="about">
          <div className="container">
            <span className="eyebrow">WHY PAT GADGETS?</span>
            <h2>Shopping made simple.</h2>
            <div className="benefits">
              <div><span>🤝</span><h3>Helpful support</h3><p>Get assistance choosing the right gadget.</p></div>
              <div><span>📦</span><h3>Easy enquiries</h3><p>Ask about models, specifications and availability.</p></div>
              <div><span>💬</span><h3>Simple ordering</h3><p>Send your selected items directly to WhatsApp.</p></div>
            </div>
          </div>
        </section>

        <section className="container contact-section">
          <h2>Looking for something specific?</h2>
          <p>Contact PAT GADGETS and let's find it for you.</p>
          <a
            className="primary-button"
            href="https://wa.me/2348104513774"
            target="_blank"
            rel="noreferrer"
          >
            Chat on WhatsApp
          </a>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <strong>PAT GADGETS.</strong>
          <p>Gadgets made easy.</p>
          <small>© 2026 PAT GADGETS. All rights reserved.</small>
        </div>
      </footer>
    </>
  );
}

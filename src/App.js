import { useState } from "react";
import products from "./data/products";
import ProductCard from "./components/ProductCard";
import "./styles/style.css";

function App() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [price, setPrice] = useState(20000);
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const filteredProducts = products
    .filter((p) =>
      category === "All" ? true : p.category === category
    )
    .filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((p) => p.price <= price);

  return (
    <div className="container">
      <h1>E-Commerce UI</h1>

      <h3>Cart Items: {cart.length}</h3>

      {/* Search */}
      <input
        type="text"
        placeholder="Search product..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Category Filter */}
      <div>
        <button onClick={() => setCategory("All")}>All</button>
        <button onClick={() => setCategory("Fashion")}>Fashion</button>
        <button onClick={() => setCategory("Electronics")}>Electronics</button>
      </div>

      {/* Price Filter */}
      <p>Max Price: ₹{price}</p>
      <input
        type="range"
        min="0"
        max="20000"
        onChange={(e) => setPrice(e.target.value)}
      />

      {/* Product Grid */}
      <div className="grid">
        {filteredProducts.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
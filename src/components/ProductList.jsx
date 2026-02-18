import "./CartSummary.css";
import { useState } from "react";

function ProductList() {
  const [cartCount, setCartCount] = useState(0);

  const products = ["Burger", "Pizza", "Fries"];

  return (
    <div className="product-list">
      <h2 className="section-title">Popular Items</h2>

      {products.map((product) => (
        <div key={product} className="product-item">
          <span style={{ color: "grey" }}>{product}</span>
          <button
            className="add-btn"
            onClick={() => setCartCount(cartCount + 1)}
          >
            Add to Cart
          </button>
        </div>
      ))}

    </div>
  );
}

export default ProductList;
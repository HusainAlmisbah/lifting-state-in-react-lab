import { useState } from "react";
import CounterDisplay from "./components/CounterDisplay";
import CounterControls from "./components/CounterControls";
import CartSummary from "./components/CartSummary";
import ProductList from "./components/ProductList";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  if (count < 0) {
    setCount(0);
  }

  function handleIncrease() {
    setCount(count + 1);
  }

  function handleDecrease() {
    setCount(count - 1);
  }

  const [cartCount, setCartCount] = useState(0);
  
  function handleAddToCart() {
    setCartCount(cartCount + 1);
  }

  function handleRemoveFromCart() {
    setCartCount(cartCount - 1);
  }

  if (cartCount < 0) {
    setCartCount(0);
  } 

  
  return (
    <div className="app">
      <h1>Latabat</h1>

      <section className="section">
        <h1 className="title">Exercise 1: Lifted Counter State</h1>

        <CounterDisplay count={count} />
        <CounterControls increase={handleIncrease} decrease={handleDecrease} />
      </section>

      <section className="section">
        <h1 className="title">Bonus: Shopping Cart</h1>

        <CartSummary cartCount={cartCount} />
        <ProductList addToCart={handleAddToCart} removeFromCart={handleRemoveFromCart} />
      </section>
    </div>
  );
}

export default App;
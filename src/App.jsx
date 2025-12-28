import React, { useState, useMemo, useCallback } from "react";
import ProductList from "./components/ProductList";
import products from "./data/products";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  // ❌ Expensive operation → optimized using useMemo
  const totalPrice = useMemo(() => {
    console.log("💰 Calculating total price");
    return products.reduce((sum, product) => sum + product.price, 0);
  }, [products]);

  // ❌ Function recreation → optimized using useCallback
  const handleProductSelect = useCallback((product) => {
    console.log("✅ Selected:", product.name);
  }, []);

  return (
    <div className="app">
      <h1>React Performance Optimization</h1>

      <div className="counter-box">
        <p>Counter: {count}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
      </div>

      <h2>Total Price: ₹{totalPrice}</h2>

      <ProductList products={products} onSelectProduct={handleProductSelect} />
    </div>
  );
}

export default App;

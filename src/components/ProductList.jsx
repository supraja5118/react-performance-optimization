import React from "react";

function ProductList({ products, onSelectProduct }) {
  console.log("🔁 ProductList re-rendered");

  return (
    <div className="product-list">
      {products.slice(0, 20).map((product) => (
        <div
          key={product.id}
          className="product-card"
          onClick={() => onSelectProduct(product)}
        >
          <h4>{product.name}</h4>
          <p>₹{product.price}</p>
        </div>
      ))}
    </div>
  );
}

export default ProductList;

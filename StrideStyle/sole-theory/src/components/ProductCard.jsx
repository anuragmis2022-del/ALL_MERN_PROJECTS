
import { useState } from "react";
import { Plus } from "lucide-react";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const [selectedSize, setSelectedSize] = useState(7);
  const [added, setAdded] = useState(false);

  const discount = Math.round(
    ((product.mrp - product.price) / product.mrp) * 100
  );

  const handleAddToCart = () => {
    addToCart(product, selectedSize);

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1200);
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />

        <span className="discount-badge">
          {discount}% OFF
        </span>
      </div>

      <div className="product-details">
        <p className="product-brand">{product.brand}</p>

        <h3>{product.name}</h3>

        <div className="price-row">
          <strong>
            ₹{product.price.toLocaleString("en-IN")}
          </strong>

          <del>
            ₹{product.mrp.toLocaleString("en-IN")}
          </del>
        </div>

        <label className="size-label">SELECT SIZE</label>

        <div className="size-options">
          {product.sizes.map(size => (
            <button
              key={size}
              className={selectedSize === size ? "size active" : "size"}
              onClick={() => setSelectedSize(size)}
              aria-pressed={selectedSize === size}
            >
              {size}
            </button>
          ))}
        </div>

        <button
          className="add-button"
          onClick={handleAddToCart}
        >
          {added ? "ADDED TO BAG ✓" : "ADD TO BAG"}
          {!added && <Plus size={17} />}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;

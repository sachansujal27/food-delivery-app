import React, { useContext, useEffect, useRef, useState } from "react";
import { CartContext } from "./CartContext";
import "./Home.css"; // re-use Home.css for panel styles
import "./CartPanel.css";
import img1 from "./img1.jpg";
function CartPanel() {
  const { showCart, closeCart } = useContext(CartContext);
  const ref = useRef(null);

  const [quantity, setQuantity] = useState(0);
  const price = 299;
  const total = quantity * price;

  // close when clicking outside
  useEffect(() => {
    function onDocClick(e) {
      if (!ref.current) return;
      if (!showCart) return;
      if (!ref.current.contains(e.target)) closeCart();
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [showCart, closeCart]);

  const increaseQty = () => setQuantity(quantity + 1);
  const decreaseQty = () => setQuantity(quantity > 0 ? quantity - 1 : 0);

  return (
    <div
      className={`Cart-panel ${showCart ? "show" : ""}`}
      ref={ref}
      role="dialog"
      aria-hidden={!showCart}
    >
      <button className="cart-button" onClick={closeCart}>
        ✕ Close
      </button>
      <div className="card">
        <img src={img1} class="card-img-top" alt="img1" />
        <h6> Pancake(Veg) </h6>
        <p>Rs.₹299</p>

        <div className="quantity-section">
          <button onClick={decreaseQty} className="qty-btn">
            -
          </button>
          <span className="qty-value">{quantity}</span>
          <button onClick={increaseQty} className="qty-btn">
            +
          </button>
        </div>
        <p className="Item-total">Item Total :Rs.{total}</p>
      </div>
      <div className="cart-total">
        <h4>Total Amount:Rs.{total}</h4>
      </div>
    </div>
  );
}

export default CartPanel;

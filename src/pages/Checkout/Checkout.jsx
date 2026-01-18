import { useSelector, useDispatch } from "react-redux";
import {
  selectCartItems,
  selectCartTotal,
  clearCart,
} from "../../store/cartSlice";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
  });

  const [message, setMessage] = useState("");

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handlePlaceOrder() {
    if (!formData.name || !formData.address || !formData.phone) {
      setMessage("Please fill all fields.");
      return;
    }

    dispatch(clearCart());
    setMessage("Order placed successfully!");

    setTimeout(() => {
      navigate("/");
    }, 1500);
  }

  if (items.length === 0)
    return <p style={{ padding: 20 }}>Your cart is empty.</p>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Checkout</h2>

      <h3>Your Details</h3>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 300, gap: 10 }}>
        <input
        name="name"
        placeholder="Full Name"
        value={formData.name}
        onChange={handleChange}
        style={{ padding: 8, border: "1px solid #ccc", borderRadius: 4 }}
        />
        <input
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
        />
        <input
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
        />
      </div>

      <h3 style={{ marginTop: 30 }}>Order Summary</h3>

      {items.map((item) => (
        <p key={item.id}>
          {item.title} × {item.quantity} = ${item.price * item.quantity}
        </p>
      ))}

      <h3>Total: ${total}</h3>

      <button
        style={{ padding: "10px 20px", marginTop: 20 }}
        onClick={handlePlaceOrder}
      >
        Place Order
      </button>

      {message && (
        <p style={{ marginTop: 20, color: "green", fontWeight: "bold" }}>
          {message}
        </p>
      )}
    </div>
  );
}

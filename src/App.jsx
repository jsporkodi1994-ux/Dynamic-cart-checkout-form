import React, { useState } from "react";
import "./App.css";

const App = () => {
  // 🔹 Checkout form data
  const [checkoutData, setCheckoutData] = useState({
    name: "",
    email: "",
    address: "",
    shippingMethod: "standard",
    pickupLocation: "",
  });

  // 🔹 Error handling
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  // 🔹 Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCheckoutData((prev) => ({ ...prev, [name]: value }));
  };

  // 🔹 Validation logic
  const validate = () => {
    const newErrors = {};

    if (!checkoutData.name) newErrors.name = "Name is required.";
    if (!checkoutData.email) newErrors.email = "Email is required.";

    if (checkoutData.shippingMethod !== "pickup" && !checkoutData.address)
      newErrors.address = "Address is required for delivery.";
    if (
      checkoutData.shippingMethod === "pickup" &&
      !checkoutData.pickupLocation
    )
      newErrors.pickupLocation = "Pickup location is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 🔹 Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(false);

    if (validate()) {
      console.log("✅ Checkout Data Submitted:", checkoutData);
      setSuccess(true);
      setCheckoutData({
        name: "",
        email: "",
        address: "",
        shippingMethod: "standard",
        pickupLocation: "",
      });
    }
  };

  return (
    <div className="app-container">
      <h1>🛒 Dynamic Cart Checkout Form</h1>

      <form onSubmit={handleSubmit} className="checkout-form">
        {/* Name */}
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={checkoutData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
          />
          {errors.name && <p className="error-msg">{errors.name}</p>}
        </div>

        {/* Email */}
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            value={checkoutData.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />
          {errors.email && <p className="error-msg">{errors.email}</p>}
        </div>

        {/* Shipping Method */}
        <div className="form-group">
          <label htmlFor="shippingMethod">Shipping Method</label>
          <select
            id="shippingMethod"
            name="shippingMethod"
            value={checkoutData.shippingMethod}
            onChange={handleChange}
          >
            <option value="standard">Standard Delivery</option>
            <option value="express">Express Delivery</option>
            <option value="pickup">Pickup from Store</option>
          </select>
        </div>

        {/* Address (only for delivery methods) */}
        {checkoutData.shippingMethod !== "pickup" && (
          <div className="form-group">
            <label htmlFor="address">Delivery Address</label>
            <input
              type="text"
              id="address"
              name="address"
              value={checkoutData.address}
              onChange={handleChange}
              placeholder="Enter your address"
            />
            {errors.address && <p className="error-msg">{errors.address}</p>}
          </div>
        )}

        {/* Pickup Location (only if pickup is selected) */}
        {checkoutData.shippingMethod === "pickup" && (
          <div className="form-group">
            <label htmlFor="pickupLocation">Pickup Location</label>
            <input
              type="text"
              id="pickupLocation"
              name="pickupLocation"
              value={checkoutData.pickupLocation}
              onChange={handleChange}
              placeholder="Enter store or branch name"
            />
            {errors.pickupLocation && (
              <p className="error-msg">{errors.pickupLocation}</p>
            )}
          </div>
        )}

        {/* Success message */}
        {success && (
          <p className="success-msg">✅ Order successfully created!</p>
        )}

        {/* Submit Button */}
        <button type="submit" className="submit-btn">
          Confirm Order
        </button>
      </form>
    </div>
  );
};

export default App;

// src/pages/Reservations.js
import { useState } from "react";
import "./Reservations.css";

function Reservations() {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: 1,
    disabilities: false,
    occasion: "",
    dining: "inside",
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Reservation Confirmed! 🎉\n\n" + JSON.stringify(formData, null, 2));
  };

  return (
    <div className="reservation-container">
      <h1 className="reservation-title">Reservation Form</h1>
      <h2 className="reservation-subtitle">Book-a-Table</h2>
      <p className="reservation-desc">
        Fill the details to confirm reservation
      </p>

      <form onSubmit={handleSubmit} className="reservation-form">
        {/* Date */}
        <label>Date</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        {/* Time */}
        <label>Time</label>
        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          required
        />

        {/* Guests */}
        <label>Guests</label>
        <input
          type="number"
          name="guests"
          min="1"
          max="20"
          value={formData.guests}
          onChange={handleChange}
          required
        />

        {/* Disabilities */}
        <label>
          <input
            type="checkbox"
            name="disabilities"
            checked={formData.disabilities}
            onChange={handleChange}
          />
          Guests with disabilities
        </label>

        {/* Occasion */}
        <label>Occasion (optional)</label>
        <select
          name="occasion"
          value={formData.occasion}
          onChange={handleChange}
        >
          <option value="">Select occasion</option>
          <option value="Birthday">🎂 Birthday</option>
          <option value="Anniversary">💍 Anniversary</option>
          <option value="Other">⭐ Other</option>
        </select>

        {/* Dining Option */}
        <fieldset className="radio-group">
          <legend>Dining Option</legend>
          <label>
            <input
              type="radio"
              name="dining"
              value="inside"
              checked={formData.dining === "inside"}
              onChange={handleChange}
            />
            Inside
          </label>
          <label>
            <input
              type="radio"
              name="dining"
              value="outside"
              checked={formData.dining === "outside"}
              onChange={handleChange}
            />
            Outside
          </label>
        </fieldset>

        {/* Contact Info */}
        <label>First Name</label>
        <input
          type="text"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          required
        />

        <label>Last Name</label>
        <input
          type="text"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          required
        />

        <label>Phone</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <button type="submit" className="confirm-btn">
          Confirm
        </button>
      </form>
    </div>
  );
}

export default Reservations;

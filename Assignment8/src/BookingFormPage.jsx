import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import movies from "./moviesData";

function BookingFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.id === parseInt(id));

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const bookingId = "BK" + Math.floor(Math.random() * 1000000);

    navigate("/success", {
      state: {
        ...formData,
        bookingId,
        movieTitle: movie.title,
      },
    });
  };

  return (
    <div className="container">
      <h1>Book Seat for {movie.title}</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          required
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          required
          onChange={handleChange}
        />

        <input
          type="tel"
          name="mobile"
          placeholder="Enter Mobile"
          required
          onChange={handleChange}
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default BookingFormPage;

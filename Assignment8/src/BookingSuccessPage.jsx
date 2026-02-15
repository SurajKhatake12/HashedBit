import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function BookingSuccessPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state;

  if (!data) {
    return <h2>No booking data found</h2>;
  }

  return (
    <div className="container success">
      <h1> Seat Booked Successfully!</h1>

      <h2>Booking ID: {data.bookingId}</h2>
      <p><strong>Movie:</strong> {data.movieTitle}</p>
      <p><strong>Name:</strong> {data.name}</p>
      <p><strong>Email:</strong> {data.email}</p>
      <p><strong>Mobile:</strong> {data.mobile}</p>

      <button onClick={() => navigate("/")}>
        Back to Home
      </button>
    </div>
  );
}

export default BookingSuccessPage;

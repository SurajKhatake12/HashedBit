import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import MovieListPage from "./MovieListPage";
import MovieDetailsPage from "./MovieDetailsPage";
import BookingFormPage from "./BookingFormPage";
import BookingSuccessPage from "./BookingSuccessPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MovieListPage />} />
        <Route path="/movie/:id" element={<MovieDetailsPage />} />
        <Route path="/book/:id" element={<BookingFormPage />} />
        <Route path="/success" element={<BookingSuccessPage />} />
      </Routes>
    </Router>
  );
}

export default App;

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
// import App from "./App.jsx";
// import HEader from "./HEader.jsx";
import { BrowserRouter, Route, Routes } from "react-router";
import App from "./App.jsx";
import Movie from "./Movie.jsx";
import About from "./About.jsx";
import Contact from "./Contact.jsx";
import SingIn from "./SingIn.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/movie" element={<Movie />} />
        <Route path="/about-us" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signin" element={<SingIn />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);

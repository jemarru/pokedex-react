// src/components/Navbar.tsx
import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h1>Pokédex</h1>
      <div>
        <Link to="/">Home</Link>
      </div>
    </nav>
  );
}

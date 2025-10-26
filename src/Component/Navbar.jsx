import React from "react";
import { Link } from "react-router-dom";

export default function Navbar(){
  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="text-xl font-semibold text-yellow-600">Portfolio Builder</div>
        <div className="flex gap-4">
          <Link to="/" className="text-sm hover:text-yellow-600">Home</Link>
          <Link to="/create" className="bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600">Create Profile</Link>
        </div>
      </div>
    </nav>
  );
}

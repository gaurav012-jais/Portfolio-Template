import React from "react";
import { Link } from "react-router-dom";

export default function Home(){
  return (
    <div className="py-10">
      <h1 className="text-3xl font-bold mb-4">Welcome — Dynamic Portfolio Generator</h1>
      <p className="text-gray-600 mb-6">
        Create your portfolio by selecting a template and filling the form.
      </p>

      <div className="space-x-3">
        <Link to="/create" className="inline-block bg-yellow-500 text-white px-4 py-2 rounded">Get Started</Link>
      </div>
    </div>
  );
}

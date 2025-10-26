import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from './Component/Navbar'
import Home from './pages/Home'
import CreatePortfolio from './pages/CreateProfile'
import ViewPortfolio from "./pages/ViewPortfolio";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/create" element={<CreatePortfolio/>} />
          <Route path="/portfolio" element={<ViewPortfolio />} />
        </Routes>
      </main>
    </div>
  );
}

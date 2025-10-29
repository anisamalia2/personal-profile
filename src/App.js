import React from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";

function App() {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#ffffff_0%,#f7f5fb_100%)]">
      <Navbar />
      <Home />
    </div>
  );
}

export default App;

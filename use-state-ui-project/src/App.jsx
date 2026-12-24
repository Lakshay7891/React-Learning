import React from "react";
import Counter from "./components/Counter";
import Hero from "./components/Hero";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="bg-black h-screen w-full text-white">
      <Counter />
      <Hero />
      <Footer />
    </div>
  );
};

export default App;

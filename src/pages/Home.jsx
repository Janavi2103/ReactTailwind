import React from "react";
import Navbar from "../components/Navbar";
import Card from "../components/Card";

const Home = () => {
  return (
    <div>
      <Navbar />

      <div className="p-6">
        <h1 className="text-2xl font-semibold text-blue-500 mb-6">
          Tailwind Working
        </h1>

        <div className="flex gap-6">
          <Card
            title="React Basics"
            description="Learn components and props in React."
          />
          <Card
            title="Tailwind CSS"
            description="Utility-first CSS framework."
          />
          <Card
            title="Vite Setup"
            description="Fast build tool for modern apps."
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
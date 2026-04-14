"use client";

import { useState } from "react";
import { Spotlight } from "@/components/ui/spotlight";

export default function QueryPage() {
  const [query, setQuery] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = async () => {
    if (!query.trim() || !name.trim()) {
      alert("Please fill all fields!");
      return;
    }

    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/query`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          message: query,
        }),
      });

      alert("Query submitted successfully!");
      setQuery("");
      setName("");
    } catch (error) {
      alert("Error submitting query!");
      console.error(error);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full bg-black overflow-hidden">
      
      {/* Spotlight */}
      <Spotlight
        className="top-0 left-0 md:left-60 md:-top-20"
        fill="white"
      />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-20 flex items-center justify-between px-8 py-4 bg-black/30 backdrop-blur-md border-b border-white/10">
        
        <h1 className="text-white font-bold text-xl md:text-2xl">
          Sanjivani
        </h1>

        <div className="flex gap-10 text-lg md:text-xl font-medium text-gray-200">
          <a href="/" className="hover:text-white transition">
            Home
          </a>
          <a href="/announcement" className="hover:text-white transition">
            Announcement
          </a>
          <a href="/query" className="text-white">
            Query
          </a>
        </div>
      </nav>

      {/* Form */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 text-center mt-20">
        
        <h1 className="bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent text-4xl md:text-6xl font-bold">
          Ask Your Query
        </h1>

        <p className="mt-4 text-neutral-400">
          Have any doubts? Drop your query below.
        </p>

        {/* Name Input */}
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your Name"
          className="mt-6 w-full max-w-xl rounded-xl bg-black/40 border border-white/10 p-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20 backdrop-blur-md"
        />

        {/* Query Box */}
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type your query here..."
          className="mt-4 w-full max-w-xl h-40 rounded-xl bg-black/40 border border-white/10 p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20 backdrop-blur-md"
        />

        {/* Button */}
        <button
          onClick={handleSubmit}
          className="mt-6 px-8 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition"
        >
          Submit Query
        </button>

      </div>
    </div>
  );
}
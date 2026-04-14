import { Spotlight } from "@/components/ui/spotlight";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full bg-black overflow-hidden">
      
      {/* 🔥 Spotlight Effect */}
      <Spotlight
        className="top-0 left-0 md:left-60 md:-top-20"
        fill="white"
      />

      {/* 🔥 Navbar */}
      <nav className="fixed top-0 left-0 w-full z-20 flex items-center justify-between px-8 py-4 bg-black/30 backdrop-blur-md border-b border-white/10">
        
        {/* Logo */}
        <h1 className="text-white font-bold text-xl md:text-2xl">
          Sanjivani
        </h1>

        {/* Menu */}
        <div className="flex gap-10 text-lg md:text-xl font-medium text-gray-200">
          
          <Link href="/" className="text-white">
            Home
          </Link>

          <Link href="/announcement" className="hover:text-white transition">
            Announcement
          </Link>

          <Link href="/query" className="hover:text-white transition">
            Query
          </Link>

        </div>
      </nav>

      {/* 🔥 Hero Section */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 text-center">
        
        <h1 className="bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent text-5xl md:text-7xl font-bold">
          Welcome to Sanjivani Event Zone
        </h1>

        <p className="mt-6 max-w-xl text-neutral-300 text-lg">
          Stay updated with all college events, announcements, and queries in one place.
        </p>

      </div>
    </div>
  );
}
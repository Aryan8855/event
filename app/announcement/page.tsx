"use client";

import { useState, useEffect, useRef } from "react";
import { Spotlight } from "@/components/ui/spotlight";

export default function AnnouncementPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const [timeLeft, setTimeLeft] = useState<{ [key: string]: string }>({});
  const [expiredMap, setExpiredMap] = useState<{ [key: string]: boolean }>({});

  const scrollRef = useRef<HTMLDivElement>(null);

  // 🔥 FETCH EVENTS
  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events`)
      .then((res) => res.json())
      .then((data) => setEvents(data));
  }, []);

  // 🔥 COUNTDOWN + EXPIRE LOGIC
  useEffect(() => {
    if (events.length === 0) return;

    const interval = setInterval(() => {
      const updatedTime: { [key: string]: string } = {};
      const expiredStatus: { [key: string]: boolean } = {};

      events.forEach((event) => {
        if (!event.deadline) {
          updatedTime[event._id] = "No deadline";
          expiredStatus[event._id] = false;
          return;
        }

        const diff =
          new Date(event.deadline).getTime() - new Date().getTime();

        if (diff <= 0) {
          updatedTime[event._id] = "Expired";
          expiredStatus[event._id] = true;
        } else {
          const h = Math.floor(diff / (1000 * 60 * 60));
          const m = Math.floor((diff / (1000 * 60)) % 60);
          const s = Math.floor((diff / 1000) % 60);

          updatedTime[event._id] = `${h}h ${m}m ${s}s`;
          expiredStatus[event._id] = false;
        }
      });

      setTimeLeft(updatedTime);
      setExpiredMap(expiredStatus);
    }, 1000);

    return () => clearInterval(interval);
  }, [events]);

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -400, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 400, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen bg-black flex flex-col items-center">

      <Spotlight className="top-0 left-0 md:left-60 md:-top-20" fill="white" />

      {/* Navbar */}
      <nav className="fixed top-0 w-full flex justify-between px-10 py-5 bg-black/30 backdrop-blur-md border-b border-white/10">
        <h1 className="text-white text-2xl font-bold">Sanjivani</h1>
        <div className="flex gap-12 text-gray-200">
          <a href="/">Home</a>
          <a href="/announcement" className="text-white">Announcement</a>
          <a href="/query">Query</a>
        </div>
      </nav>

      {/* Board */}
      <div className="mt-36 w-full max-w-7xl px-6">
        <div className="relative bg-white/10 backdrop-blur-2xl rounded-3xl p-10">

          <h2 className="text-white text-4xl text-center mb-10">
            Event Announcement Board
          </h2>

          {/* Slider */}
          <div
            ref={scrollRef}
            className="flex gap-8 overflow-x-auto px-12"
          >
            {events.map((event) => {
              const isExpired = expiredMap[event._id];

              return (
                <div
                  key={event._id}
                  className={`min-w-[320px] rounded-2xl overflow-hidden shadow-lg transition ${
                    isExpired
                      ? "bg-gray-300 opacity-60 cursor-not-allowed"
                      : "bg-white cursor-pointer hover:scale-105"
                  }`}
                  onClick={() => {
                    if (!isExpired) setSelected(event);
                  }}
                >
                  <img
                    src={event.image}
                    className="w-full h-64 object-cover"
                  />

                  <div className="p-5 text-center">
                    <h3 className="font-semibold text-lg text-black">
                      {event.title}
                    </h3>

                    <p className="text-sm text-gray-600">
                      {event.department}
                    </p>

                    {/* 🔥 TIMER */}
                    <p
                      className={`mt-2 font-semibold ${
                        isExpired ? "text-gray-700" : "text-red-500"
                      }`}
                    >
                      {timeLeft[event._id] || "Calculating..."}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 🔥 MODAL */}
      {selected && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center">
          <div className="bg-white p-8 rounded-xl text-center w-[90%] max-w-md">

            <h2 className="text-xl font-bold">{selected.title}</h2>

            <p className="text-gray-600 mb-2">
              {selected.department}
            </p>

            <p className="text-red-500 mb-4">
              {timeLeft[selected._id]}
            </p>

            {/* 🔥 REGISTER BUTTON */}
            {!expiredMap[selected._id] ? (
              <a
                href={selected.formLink}
                target="_blank"
                className="block bg-black text-white px-6 py-2 rounded-full"
              >
                Register Now
              </a>
            ) : (
              <button
                disabled
                className="bg-gray-400 text-white px-6 py-2 rounded-full cursor-not-allowed"
              >
                Registration Closed
              </button>
            )}

            <button
              onClick={() => setSelected(null)}
              className="mt-4"
            >
              Cancel
            </button>

          </div>
        </div>
      )}
    </div>
  );
}
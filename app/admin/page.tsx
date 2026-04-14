"use client";

import { useState, useEffect } from "react";
import { Spotlight } from "@/components/ui/spotlight";
import { useRouter } from "next/navigation";

export default function AdminPanel() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [formLink, setFormLink] = useState("");
  const [department, setDepartment] = useState("");
  const [hours, setHours] = useState("");

  const [events, setEvents] = useState<any[]>([]);
  const [queries, setQueries] = useState<any[]>([]);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("upload");

  // 🔐 AUTH CHECK
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/admin/login");
    }
  }, []);

  const getToken = () => localStorage.getItem("token");

  // 🔥 FETCH EVENTS
  const fetchEvents = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events`);
    const data = await res.json();
    setEvents(data);
  };

  // 🔥 FETCH QUERIES
  const fetchQueries = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/query`);
    const data = await res.json();
    setQueries(data);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    if (activeTab === "query") fetchQueries();
  }, [activeTab]);

  // 🔥 UPLOAD EVENT
  const handleUpload = async () => {
    const token = getToken();

    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title,
        image,
        formLink,
        department,
        hours,
      }),
    });

    alert("Event Uploaded!");
    resetForm();
    fetchEvents();
  };

  // 🔥 UPDATE EVENT
  const handleUpdate = async () => {
    if (!selectedId) return;

    const token = getToken();

    await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/events/${selectedId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          image,
          formLink,
          department,
          hours,
        }),
      }
    );

    alert("Event Updated!");
    resetForm();
    fetchEvents();
  };

  // 🔥 DELETE EVENT
  const handleDelete = async (id: string) => {
    const token = getToken();

    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/events/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    alert("Event Deleted!");
    fetchEvents();
  };

  const selectEvent = (event: any) => {
    setSelectedId(event._id);
    setTitle(event.title);
    setImage(event.image);
    setFormLink(event.formLink);
    setDepartment(event.department);
    setHours("");
  };

  const resetForm = () => {
    setSelectedId(null);
    setTitle("");
    setImage("");
    setFormLink("");
    setDepartment("");
    setHours("");
  };

  // 🔥 MARK QUERY COMPLETE
  const markComplete = async (id: string) => {
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/query/${id}`, {
      method: "PUT",
    });
    fetchQueries();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/admin/login");
  };

  const pending = queries.filter((q) => !q.completed);
  const completed = queries.filter((q) => q.completed);

  const pendingCount = pending.length;

  return (
    <div className="relative min-h-screen bg-black text-white px-10 py-8">

      <Spotlight className="top-0 left-0 md:left-60 md:-top-20" fill="white" />

      {/* NAVBAR */}
      <nav className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-bold">Admin Panel</h1>

        <div className="flex gap-6 items-center">
          <button onClick={() => setActiveTab("upload")}>
            Upload
          </button>

          <button onClick={() => setActiveTab("query")}>
            View Query
            {pendingCount > 0 && (
              <span className="ml-2 bg-red-500 px-2 py-1 text-xs rounded-full">
                {pendingCount}
              </span>
            )}
          </button>

          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      {/* UPLOAD TAB */}
      {activeTab === "upload" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          <div className="bg-white/10 p-6 rounded-2xl h-[500px] overflow-y-auto">
            <h2 className="mb-4 text-lg">Uploaded Events</h2>

            {events.map((event) => (
              <div
                key={event._id}
                className="bg-white/10 p-4 mb-3 rounded-xl flex justify-between items-center"
              >
                <div
                  onClick={() => selectEvent(event)}
                  className="cursor-pointer"
                >
                  <p>{event.title}</p>
                  <p className="text-sm text-gray-400">
                    {event.department}
                  </p>
                </div>

                <button
                  onClick={() => handleDelete(event._id)}
                  className="bg-red-500 px-3 py-1 rounded-full"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>

          <div className="bg-white/10 p-6 rounded-2xl flex flex-col gap-4">

            <input
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="p-3 bg-black/40"
            />

            <input
              placeholder="Department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="p-3 bg-black/40"
            />

            <input
              placeholder="Image URL"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="p-3 bg-black/40"
            />

            <input
              placeholder="Form Link"
              value={formLink}
              onChange={(e) => setFormLink(e.target.value)}
              className="p-3 bg-black/40"
            />

            <input
              type="number"
              placeholder="Hours"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              className="p-3 bg-black/40"
            />

            {!selectedId ? (
              <button
                onClick={handleUpload}
                className="bg-white text-black p-3 rounded-full"
              >
                Upload
              </button>
            ) : (
              <button
                onClick={handleUpdate}
                className="bg-yellow-400 text-black p-3 rounded-full"
              >
                Update
              </button>
            )}

          </div>
        </div>
      )}

      {/* QUERY TAB */}
      {activeTab === "query" && (
        <div className="max-w-4xl mx-auto">

          <h2 className="text-xl mb-4">Pending Queries</h2>

          {pending.map((q) => (
            <div
              key={q._id}
              className="bg-white/10 p-4 mb-3 rounded-xl flex justify-between items-center"
            >
              <div>
                <p className="font-semibold">{q.name}</p>
                <p>{q.message}</p>

                <p className="text-xs text-gray-400 mt-1">
                  {new Date(q.createdAt).toLocaleString()}
                </p>
              </div>

              <input
                type="checkbox"
                onChange={() => markComplete(q._id)}
                className="w-5 h-5"
              />
            </div>
          ))}

          <h2 className="text-xl mt-10 mb-4">Completed Queries</h2>

          {completed.map((q) => (
            <div
              key={q._id}
              className="bg-white/10 p-4 mb-3 rounded-xl opacity-60 line-through"
            >
              <p className="font-semibold">{q.name}</p>
              <p>{q.message}</p>

              <p className="text-xs text-gray-400 mt-1">
                {new Date(q.createdAt).toLocaleString()}
              </p>
            </div>
          ))}

        </div>
      )}
    </div>
  );
}
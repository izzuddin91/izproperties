"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  // Load notes
  useEffect(() => {
    fetch("/api/notes")
      .then((res) => res.json())
      .then((data) => setNotes(data));
  }, []);

  // Add new note
  const addNote = async () => {
    if (!text) return;
    await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    setText("");
    // Reload notes
    const updated = await fetch("/api/notes").then((r) => r.json());
    setNotes(updated);
  };

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Next.js + MongoDB Notes</h1>

      <div className="mt-4">
        <input
          type="text"
          className="border p-2 mr-2"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a note..."
        />
        <button
          onClick={addNote}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      <ul className="mt-6 space-y-2">
        {notes.map((n) => (
          <li key={n._id} className="border p-2 rounded">
            {n.text} <span className="text-gray-400">({n._id})</span>
          </li>
        ))}
      </ul>
    </main>
  );
}

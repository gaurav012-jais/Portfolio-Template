import React, { useState } from "react";

export default function Services({ data, onChange }) {
  const [service, setService] = useState({ title: "", description: "" });
  const add = () => {
    const updated = [...data.services, service];
    onChange(updated);
    setService({ title: "", description: "" });
  };

  return (
    <div>
      <div className="flex gap-2 mb-3">
        <input
          value={service.title}
          onChange={(e) => setService({ ...service, title: e.target.value })}
          placeholder="Service Title"
          className="border p-2 rounded w-1/3"
        />
        <input
          value={service.description}
          onChange={(e) => setService({ ...service, description: e.target.value })}
          placeholder="Description"
          className="border p-2 rounded flex-1"
        />
        <button onClick={add} className="bg-yellow-500 text-white px-3 rounded">Add</button>
      </div>
      <ul className="list-disc pl-6">
        {data.services?.map((s, i) => (
          <li key={i}>{s.title} – {s.description}</li>
        ))}
      </ul>
    </div>
  );
}

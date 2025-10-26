import React, { useState } from "react";

export default function Projects({ data, onChange }) {
  const [proj, setProj] = useState({ title: "", tech: "", desc: "" });

  const add = () => {
    const updated = [...data.projects, proj];
    onChange(updated);
    setProj({ title: "", tech: "", desc: "" });
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-3">
        <input value={proj.title} onChange={(e)=>setProj({...proj,title:e.target.value})} placeholder="Project Title" className="border p-2 rounded w-1/3" />
        <input value={proj.tech} onChange={(e)=>setProj({...proj,tech:e.target.value})} placeholder="Tech Stack" className="border p-2 rounded w-1/3" />
        <input value={proj.desc} onChange={(e)=>setProj({...proj,desc:e.target.value})} placeholder="Description" className="border p-2 rounded flex-1" />
        <button onClick={add} className="bg-yellow-500 text-white px-3 rounded">Add</button>
      </div>
      <ul className="list-disc pl-6">
        {data.projects?.map((p, i)=>(
          <li key={i}>{p.title} ({p.tech}) - {p.desc}</li>
        ))}
      </ul>
    </div>
  );
}

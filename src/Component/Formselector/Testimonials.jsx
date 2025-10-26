import React, { useState } from "react";

export default function Testimonials({ data, onChange }) {
  const [item, setItem] = useState({ name: "", review: "" });
  const add = () => {
    const updated = [...data.testimonials, item];
    onChange(updated);
    setItem({ name: "", review: "" });
  };

  return (
    <div>
      <div className="flex gap-2 mb-3">
        <input value={item.name} onChange={(e)=>setItem({...item,name:e.target.value})} placeholder="Client Name" className="border p-2 rounded w-1/3" />
        <input value={item.review} onChange={(e)=>setItem({...item,review:e.target.value})} placeholder="Review" className="border p-2 rounded flex-1" />
        <button onClick={add} className="bg-yellow-500 text-white px-3 rounded">Add</button>
      </div>
      <ul className="list-disc pl-6">
        {data.testimonials?.map((t,i)=><li key={i}>{t.name}: "{t.review}"</li>)}
      </ul>
    </div>
  );
}

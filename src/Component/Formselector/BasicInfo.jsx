import React from "react";

export default function BasicInfo({ data, onChange }) {
  const handle = (e) => onChange({ ...data.basic, [e.target.name]: e.target.value });

  return (
    <div className="space-y-3">
      <input name="name" placeholder="Full Name" onChange={handle} className="border p-2 w-full rounded" />
      <input name="title" placeholder="Title / Role" onChange={handle} className="border p-2 w-full rounded" />
      <input name="tagline" placeholder="Short Tagline" onChange={handle} className="border p-2 w-full rounded" />
      <input name="image" placeholder="Profile Image URL" onChange={handle} className="border p-2 w-full rounded" />
    </div>
  );
}

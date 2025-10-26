import React from "react";

export default function AboutMe({ data, onChange }) {
  const handle = (e) => onChange({ ...data.about, [e.target.name]: e.target.value });

  return (
    <div className="space-y-3">
      <textarea name="bio" placeholder="Bio" onChange={handle} className="border p-2 w-full rounded" />
      <input name="experience" placeholder="Years of Experience" onChange={handle} className="border p-2 w-full rounded" />
      <input name="location" placeholder="Location" onChange={handle} className="border p-2 w-full rounded" />
      <input name="skills" placeholder="Skills (comma separated)" onChange={handle} className="border p-2 w-full rounded" />
    </div>
  );
}

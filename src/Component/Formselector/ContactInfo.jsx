import React from "react";

export default function ContactInfo({ data, onChange }) {
  const handle = (e) => onChange({ ...data.contact, [e.target.name]: e.target.value });

  return (
    <div className="space-y-3">
      <input name="email" placeholder="Email" onChange={handle} className="border p-2 w-full rounded" />
      <input name="phone" placeholder="Phone Number" onChange={handle} className="border p-2 w-full rounded" />
      <textarea name="message" placeholder="Contact Message" onChange={handle} className="border p-2 w-full rounded" />
    </div>
  );
}

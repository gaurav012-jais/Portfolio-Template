import React from "react";

export default function Template2({ data }) {
  const { basic, about, services, projects, testimonials, contact } = data;

  return (
    <div className="bg-white shadow rounded-lg p-8">
      {/* Header */}
      <div className="flex items-center gap-6 border-b pb-6 mb-6">
        <img
          src={basic.image || "https://via.placeholder.com/100"}
          alt={basic.name}
          className="w-32 h-32 rounded-full object-cover border"
        />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">{basic.name}</h1>
          <p className="text-gray-500">{basic.title}</p>
          <p className="text-sm text-gray-400">{basic.tagline}</p>
        </div>
      </div>

      {/* About */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-2 text-gray-700">About Me</h2>
        <p>{about.bio}</p>
        <p className="text-sm text-gray-500 mt-2">
          {about.experience} years experience • {about.location}
        </p>
        <p className="text-sm text-gray-600 mt-1">
          Skills: {about.skills}
        </p>
      </section>

      {/* Projects */}
      {projects?.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3 text-gray-700">Projects</h2>
          {projects.map((p, i) => (
            <div key={i} className="border rounded p-3 mb-2">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="text-sm text-gray-500">{p.tech}</p>
              <p className="text-sm">{p.desc}</p>
            </div>
          ))}
        </section>
      )}

      {/* Services */}
      {services?.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2 text-gray-700">Services</h2>
          <ul className="list-disc pl-6">
            {services.map((s, i) => <li key={i}>{s.title} — {s.description}</li>)}
          </ul>
        </section>
      )}

      {/* Testimonials */}
      {testimonials?.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2 text-gray-700">Testimonials</h2>
          {testimonials.map((t, i) => (
            <p key={i} className="italic">“{t.review}” — {t.name}</p>
          ))}
        </section>
      )}

      {/* Contact */}
      <section className="border-t pt-4 text-center text-gray-700">
        <h3 className="font-semibold">Contact Me</h3>
        <p>{contact.email}</p>
        <p>{contact.phone}</p>
        <p className="text-sm mt-1">{contact.message}</p>
      </section>
    </div>
  );
}

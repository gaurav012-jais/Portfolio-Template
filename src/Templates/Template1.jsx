import React from "react";

export default function Template1({ data }) {
  const { basic, about, services, projects, testimonials, contact } = data;

  return (
    <div className="bg-yellow-50 p-6 rounded-lg shadow-lg">
      {/* Header */}
      <div className="text-center mb-10">
        <img
          src={basic.image || "https://via.placeholder.com/100"}
          alt={basic.name}
          className="mx-auto w-32 h-32 rounded-full border-4 border-yellow-400 mb-4"
        />
        <h1 className="text-3xl font-bold text-yellow-700">{basic.name}</h1>
        <p className="text-gray-700">{basic.title}</p>
        <p className="text-sm text-gray-500 mt-1">{basic.tagline}</p>
      </div>

      {/* About */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-yellow-700 mb-2">About Me</h2>
        <p>{about.bio}</p>
        <p className="mt-2 text-sm text-gray-500">
          Experience: {about.experience} years • Location: {about.location}
        </p>
        <p className="mt-1 text-sm text-gray-600">
          Skills: {about.skills}
        </p>
      </section>

      {/* Services */}
      {services?.length > 0 && (
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-yellow-700 mb-2">Services</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {services.map((s, i) => (
              <div key={i} className="bg-white p-4 rounded shadow">
                <h3 className="font-semibold text-yellow-700">{s.title}</h3>
                <p className="text-sm text-gray-600">{s.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects?.length > 0 && (
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-yellow-700 mb-2">Projects</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {projects.map((p, i) => (
              <div key={i} className="bg-white p-4 rounded shadow">
                <h3 className="font-semibold">{p.title}</h3>
                <p className="text-sm text-gray-500">{p.tech}</p>
                <p className="text-sm mt-1">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonials?.length > 0 && (
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-yellow-700 mb-2">Testimonials</h2>
          <div className="space-y-2">
            {testimonials.map((t, i) => (
              <blockquote key={i} className="bg-white p-3 rounded italic">
                “{t.review}” — {t.name}
              </blockquote>
            ))}
          </div>
        </section>
      )}

      {/* Contact */}
      <section className="text-center mt-8 bg-yellow-100 p-4 rounded">
        <h2 className="text-xl font-semibold text-yellow-700 mb-2">Contact</h2>
        <p>Email: {contact.email}</p>
        <p>Phone: {contact.phone}</p>
        <p className="text-sm text-gray-600 mt-2">{contact.message}</p>
      </section>
    </div>
  );
}

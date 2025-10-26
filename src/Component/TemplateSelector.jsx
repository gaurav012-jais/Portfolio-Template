import React from "react";
import TemplateCard from '../Component/TemplateCard'

const templates = [
  {
    id: "template-1",
    title: "Classic Yellow",
    description: "Paged layout with profile cards, skills and services blocks.",
    previewImage: null
  },
  {
    id: "template-2",
    title: "Modern Minimal",
    description: "Clean single column layout with gallery and testimonials.",
    previewImage: null
  }
];

export default function TemplateSelector({ selected, onSelect }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {templates.map(t => (
        <TemplateCard  key={t.id}
          template={t}
          isSelected={selected === t.id}
          onSelect={() => onSelect(t.id)}
          />
      ))}
    </div>
  );
}

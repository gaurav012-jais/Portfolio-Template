import React from "react";

export default function TemplateCard({ template, isSelected, onSelect }) {
  return (
    <div className={`bg-white rounded shadow p-6 flex flex-col justify-between ${isSelected ? "ring-4 ring-yellow-200" : ""}`}>
      <div>
        <div className="h-40 bg-gray-100 rounded mb-4 flex items-center justify-center text-gray-400">
          {/* placeholder preview */}
          <span>Preview</span>
        </div>
        <h3 className="text-xl font-semibold">{template.title}</h3>
        <p className="text-gray-600 mt-2">{template.description}</p>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <button
          onClick={onSelect}
          className={`px-3 py-1 rounded ${isSelected ? "bg-yellow-600 text-white" : "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"}`}
        >
          {isSelected ? "Selected" : "Select Template"}
        </button>

        <button className="text-sm underline text-gray-500">Preview</button>
      </div>
    </div>
  );
}

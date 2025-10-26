import React from "react";

export default function StepIndicator({ current, steps }) {
  return (
    <div className="flex flex-wrap gap-3">
      {steps.map((s, i) => (
        <div
          key={i}
          className={`px-3 py-1 rounded-full text-sm ${
            i === current ? "bg-yellow-500 text-white" : "bg-gray-100 text-gray-600"
          }`}
        >
          {i + 1}. {s}
        </div>
      ))}
    </div>
  );
}

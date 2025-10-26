import React, { useState } from "react";
import TemplateSelector from "../Component/TemplateSelector";
import PortfolioForm from "./PortfolioForm";

export default function CreateProfile() {
  const [selectedTemplate, setSelectedTemplate] = useState(
    localStorage.getItem("selectedTemplate") || ""
  );
  const [submitted, setSubmitted] = useState(false);
  const [data, setData] = useState(null);

  return (
    <div className="p-6">
    
      {!selectedTemplate ? (
        <>
          <h2 className="text-2xl font-semibold mb-4">Choose Your Template</h2>
          <TemplateSelector
            selected={selectedTemplate}
            onSelect={(t) => {
              setSelectedTemplate(t);
              localStorage.setItem("selectedTemplate", t);
            }}
          />
        </>
      ) : 
    
      !submitted ? (
        <>
          <h2 className="text-2xl font-semibold mb-4">
            Fill Your Portfolio Details
          </h2>
          <PortfolioForm
            onSubmit={(formData) => {
              setData(formData);
              setSubmitted(true);
              localStorage.setItem("portfolioData", JSON.stringify(formData));
            }}
          />
        </>
      ) : (
      
        <div className="bg-white p-6 rounded shadow text-center">
          <h3 className="text-xl font-semibold mb-2">Profile Preview</h3>
          <p>Name: {data?.basic?.name}</p>
          <p>Title: {data?.basic?.title}</p>

          <a
            href="/portfolio"
            className="inline-block bg-yellow-500 text-white px-4 py-2 rounded mt-4 hover:bg-yellow-600 transition"
          >
            View Full Portfolio
          </a>

          <div className="mt-4">
            <button
              onClick={() => {
                setSubmitted(false);
              }}
              className="text-sm text-gray-500 underline hover:text-gray-700"
            >
              Edit Information
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

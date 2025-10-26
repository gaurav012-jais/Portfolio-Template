import React from "react";
import Template1 from '../Templates/Template1';
import Template2 from '../Templates/Template2';


export default function ViewPortfolio() {
  const selectedTemplate = localStorage.getItem("selectedTemplate");
  const stored = localStorage.getItem("portfolioData");
  const data = stored ? JSON.parse(stored) : null;

  if (!data || !selectedTemplate)
    return <p className="text-center mt-20 text-gray-500">No portfolio data found. Please create one.</p>;

  return (
    <div>
      {selectedTemplate === "template-1" ? (
        <Template1 data={data} />
      ) : (
        <Template2 data={data} />
      )}
    </div>
  );
}

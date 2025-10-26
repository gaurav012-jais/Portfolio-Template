import React, { useState } from "react";
import StepIndicator from "../Component/StepIndicator";
import BasicInfo from "../Component/Formselector/BasicInfo";
import AboutMe from "../Component/Formselector/Aboutme";
import Services from "../Component/Formselector/Services";
import Projects from "../Component/Formselector/Projects";
import Testimonials from "../Component/Formselector/Testimonials";
import ContactInfo from "../Component/Formselector/ContactInfo";

export default function PortfolioForm({ onSubmit }) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    basic: {},
    about: {},
    services: [],
    projects: [],
    testimonials: [],
    contact: {}
  });

  const sections = [
    { title: "Basic Info", component: BasicInfo },
    { title: "About Me", component: AboutMe },
    { title: "Services", component: Services },
    { title: "Projects", component: Projects },
    { title: "Testimonials", component: Testimonials },
    { title: "Contact Info", component: ContactInfo },
  ];

  const Current = sections[step].component;

  const next = () => setStep((s) => Math.min(s + 1, sections.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const handleChange = (section, data) => {
    setFormData((prev) => ({ ...prev, [section]: data }));
  };

  const handleSubmit = () => {
    localStorage.setItem("portfolioData", JSON.stringify(formData));
    onSubmit?.(formData);
  };

  return (
    <div className="bg-white p-6 rounded shadow-md">
      <StepIndicator current={step} steps={sections.map((s) => s.title)} />
      <div className="mt-6">
        <Current
          data={formData}
          onChange={(data) => handleChange(sections[step].title.toLowerCase().replace(" ", ""), data)}
        />
      </div>

      <div className="flex justify-between mt-6">
        <button
          onClick={back}
          disabled={step === 0}
          className="bg-gray-200 px-4 py-2 rounded disabled:opacity-50"
        >
          Back
        </button>
        {step < sections.length - 1 ? (
          <button onClick={next} className="bg-yellow-500 text-white px-4 py-2 rounded">
            Next
          </button>
        ) : (
          <button onClick={handleSubmit} className="bg-green-600 text-white px-4 py-2 rounded">
            Submit
          </button>
        )}
      </div>
    </div>
  );
}

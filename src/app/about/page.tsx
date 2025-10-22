// app/about/page.tsx
import React from "react";

const About: React.FC = () => {
  return (
    <section>
      <h1 className="text-2xl font-bold mb-4">About This Demo</h1>
      <p className="text-gray-700 mb-4">
        This project demonstrates a Next.js 15 + TypeScript + Tailwind CSS setup
        with mock Gemini-inspired resources.
      </p>
      <p className="text-gray-700">
        It’s built using local JSON data only — no external APIs or real Gemini
        data. Designed for learning and experimentation.
      </p>
    </section>
  );
};

export default About;

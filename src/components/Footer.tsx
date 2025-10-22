// components/Footer.tsx
import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 border-t mt-10 py-6">
      <div className="container mx-auto text-center text-gray-600 text-sm">
        <p>© {new Date().getFullYear()} Gemini Explorer (Demo)</p>
        <p className="mt-1">
          Data is mock — created for educational and project use.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

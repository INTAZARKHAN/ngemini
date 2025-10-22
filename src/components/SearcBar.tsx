// components/SearchBar.tsx
"use client";

import React from "react";

interface Props {
  query: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

const SearchBar: React.FC<Props> = ({ query, onChange, onSubmit }) => {
  return (
    <div className="flex gap-2">
      <input
        type="text"
        placeholder="Search..."
        value={query}
        onChange={(e) => onChange(e.target.value)}
        className="border p-2 rounded w-full focus:ring-2 focus:ring-blue-400 outline-none"
      />
      <button
        onClick={onSubmit}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        Search
      </button>
    </div>
  );
};

export default SearchBar;

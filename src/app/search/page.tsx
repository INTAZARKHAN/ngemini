// app/search/page.tsx
"use client";

import React, { useState } from "react";
import ResultCard from "@/components/ResultCard";
import { searchResources } from "@/lib/gemini";

const SearchPage: React.FC = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(() => searchResources(""));

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setResults(searchResources(query));
  };

  return (
    <section>
      <h1 className="text-2xl font-semibold mb-4">Search Resources</h1>
      <form onSubmit={handleSearch} className="mb-6 flex gap-2">
        <input
          type="text"
          placeholder="Search by title, tag or summary"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full border p-2 rounded"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Search
        </button>
      </form>

      {results.length === 0 ? (
        <p className="text-gray-500">No resources found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {results.map((r) => (
            <ResultCard key={r.id} resource={r} />
          ))}
        </div>
      )}
    </section>
  );
};

export default SearchPage;

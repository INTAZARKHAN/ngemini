// app/page.tsx
import React from "react";
import Link from "next/link";
import { getAllResources } from "@/lib/gemini";
import ResultCard from "@/components/ResultCard";

const Home: React.FC = () => {
  const resources = getAllResources().slice(0, 6); // show first 6

  return (
    <section>
      <h1 className="text-3xl font-bold mb-4">
        Explore Model Resources (Mock)
      </h1>
      <p className="mb-6 text-gray-700">
        Browse a collection of mock Gemini-inspired data resources.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {resources.map((r) => (
          <ResultCard key={r.id} resource={r} />
        ))}
      </div>

      <div className="mt-8">
        <Link href="/search" className="text-blue-600 underline">
          Search all resources →
        </Link>
      </div>
    </section>
  );
};

export default Home;

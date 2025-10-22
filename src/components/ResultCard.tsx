// components/ResultCard.tsx
import React from "react";
import Link from "next/link";
import { Resource } from "@/lib/gemini";

interface Props {
  resource: Resource;
}

const ResultCard: React.FC<Props> = ({ resource }) => {
  return (
    <div className="border bg-white rounded-lg shadow-sm hover:shadow-md transition p-4 flex flex-col">
      <h2 className="text-lg font-semibold mb-2">{resource.title}</h2>
      <p className="text-sm text-gray-600 flex-grow">{resource.summary}</p>
      <div className="mt-3 text-sm">
        <span className="text-gray-500">Tags:</span>{" "}
        {resource.tags.map((tag, i) => (
          <span
            key={i}
            className="inline-block bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-xs mr-1"
          >
            {tag}
          </span>
        ))}
      </div>
      <Link
        href={`/resource/${resource.id}`}
        className="mt-4 text-blue-600 font-medium hover:underline"
      >
        View Details →
      </Link>
    </div>
  );
};

export default ResultCard;

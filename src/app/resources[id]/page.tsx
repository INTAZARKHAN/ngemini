// app/resource/[id]/page.tsx
import React from "react";
import { getResourceById, Resource } from "../.././lib/gemini";

interface Props {
  params: { id: string };
}

const ResourcePage = ({ params }: Props) => {
  const resource: Resource | undefined = getResourceById(params.id);

  if (!resource) {
    return <p className="text-red-500 mt-6 text-center">Resource not found.</p>;
  }

  return (
    <article className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-sm mt-6">
      <h1 className="text-3xl font-bold mb-2 text-blue-700">
        {resource.title}
      </h1>

      <p className="text-sm text-gray-500 mb-4">
        Category: {resource.category}
      </p>

      <div className="prose max-w-none mb-6 text-gray-700 leading-relaxed">
        <p>{resource.content}</p>
      </div>

      <div className="mt-4">
        <h2 className="font-semibold mb-2 text-gray-800">Tags</h2>
        <div className="flex flex-wrap gap-2">
          {resource.tags.map((tag, i) => (
            <span
              key={i}
              className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};

export default ResourcePage;

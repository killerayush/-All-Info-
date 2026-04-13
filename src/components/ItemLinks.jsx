import React from "react";

export function ItemLinks({ item }) {
  return (
    <div className="mt-2 flex gap-2 overflow-x-auto">
      {Object.entries(item.links || {}).map(([platform, link]) => (
        <a
          key={platform}
          href={link}
          className="rounded-full bg-gray-800 px-3 py-1 text-sm capitalize"
          target="_blank"
          rel="noreferrer"
        >
          {platform}
        </a>
      ))}
    </div>
  );
}

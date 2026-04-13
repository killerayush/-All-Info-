import React from "react";

const STYLE_OPTIONS = [
  { label: "🔄 Try Bold Fit", value: "bold" },
  { label: "🔄 Try Budget Fit", value: "budget" },
  { label: "🔄 Try Premium Fit", value: "premium" },
];

export function RetryStyleButtons({ userInput, onRegenerate }) {
  function regenerate(styleType) {
    onRegenerate({
      ...userInput,
      style: styleType,
    });
  }

  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {STYLE_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => regenerate(option.value)}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

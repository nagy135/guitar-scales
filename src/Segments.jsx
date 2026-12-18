import React from "react";

export default function Segments({
  label,
  values,
  value,
  onChange,
  disabled = false,
}) {
  return (
    <div className="segments" role="group" aria-label={label}>
      {values.map(([id, text]) => (
        <button
          key={id}
          type="button"
          disabled={disabled}
          aria-pressed={value === id}
          onClick={() => onChange(id)}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

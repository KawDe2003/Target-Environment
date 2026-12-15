import React from "react";

export default function Loading() {
  return (
    <div
      aria-label="Loading"
      aria-live="polite"
      role="status"
      className="min-h-[60vh] max-w-6xl mx-auto px-4 py-12 space-y-6 animate-pulse"
    >
      <div className="h-8 w-56 bg-slate-200 rounded-lg mx-auto" />
      <div className="h-4 w-80 bg-slate-100 rounded mx-auto" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        <div className="h-44 bg-slate-100 rounded-2xl" />
        <div className="h-44 bg-slate-100 rounded-2xl" />
        <div className="h-44 bg-slate-100 rounded-2xl" />
      </div>
    </div>
  );
}

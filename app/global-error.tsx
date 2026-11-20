"use client";

import React from "react";
import { AlertCircle, RotateCcw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-50 text-[#0B1B3D] min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center bg-white p-8 rounded-3xl shadow-xl border border-slate-200">
          <div className="w-16 h-16 rounded-2xl bg-red-50 text-[#DC2626] mx-auto flex items-center justify-center mb-4 border border-red-200">
            <AlertCircle className="w-8 h-8 text-[#DC2626]" />
          </div>

          <h1 className="text-2xl font-black text-[#0B1B3D] font-heading mb-2">
            System Notice
          </h1>

          <p className="text-sm text-slate-600 mb-6">
            A temporary system error occurred. Please click below to refresh the application.
          </p>

          <button
            onClick={() => reset()}
            className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-md flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <RotateCcw className="w-4 h-4 text-white" />
            <span>Reload Application</span>
          </button>
        </div>
      </body>
    </html>
  );
}

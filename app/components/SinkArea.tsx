"use client";

import { useState } from "react";

export default function SinkArea() {
  const [waterRunning, setWaterRunning] = useState(false);

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Upper Cabinets */}
      <div className="w-[300px] h-[180px] bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg shadow-2xl border-4 border-slate-900">
        <div className="flex gap-1 p-4">
          {[1, 2].map((door) => (
            <div
              key={door}
              className="flex-1 h-full bg-gradient-to-br from-slate-600 to-slate-700 rounded border-2 border-slate-500 flex items-center justify-center"
            >
              <div className="w-2 h-8 bg-gray-400 rounded-full"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Sink */}
      <div className="w-[300px] h-[250px] bg-gradient-to-b from-gray-300 to-gray-400 rounded-lg shadow-xl border-4 border-gray-500 relative overflow-hidden">
        {/* Counter Top */}
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-gray-200 to-gray-300 border-b-2 border-gray-400"></div>

        {/* Sink Basin */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-40 h-24 bg-gradient-to-br from-gray-400 via-gray-500 to-gray-600 rounded-[20px] shadow-inner border-2 border-gray-600">
          {/* Drain */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-8 h-8 bg-gray-700 rounded-full border-2 border-gray-800"></div>
        </div>

        {/* Faucet */}
        <div className="absolute top-14 left-1/2 -translate-x-1/2 flex flex-col items-center">
          <div className="w-16 h-4 bg-gradient-to-r from-gray-400 to-gray-500 rounded-t-lg"></div>
          <div className="w-3 h-12 bg-gradient-to-r from-gray-400 to-gray-500"></div>
          <div className="w-6 h-6 bg-gradient-to-br from-gray-500 to-gray-600 rounded-b-lg cursor-pointer hover:bg-gray-400 transition"
            onClick={() => setWaterRunning(!waterRunning)}
          >
            <div className="w-full h-full flex items-center justify-center text-xs text-white">
              💧
            </div>
          </div>
        </div>

        {/* Water Animation */}
        {waterRunning && (
          <div className="absolute top-[120px] left-1/2 -translate-x-1/2 w-1 h-16 bg-gradient-to-b from-blue-200 via-blue-300 to-transparent opacity-60 animate-pulse"></div>
        )}
      </div>

      {/* Lower Cabinets */}
      <div className="w-[300px] h-[180px] bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg shadow-2xl border-4 border-slate-900">
        <div className="flex gap-1 p-4">
          {[1, 2].map((door) => (
            <div
              key={door}
              className="flex-1 h-full bg-gradient-to-br from-slate-600 to-slate-700 rounded border-2 border-slate-500 flex items-center justify-center"
            >
              <div className="w-2 h-8 bg-gray-400 rounded-full"></div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-gray-600 text-sm">Click faucet to toggle water</p>
    </div>
  );
}

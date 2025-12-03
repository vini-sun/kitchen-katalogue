"use client";

import { useState } from "react";
import { KitchenItem } from "../types/kitchen";

interface PantryProps {
  items: KitchenItem[];
  onItemClick: (item: KitchenItem) => void;
}

export default function Pantry({ items, onItemClick }: PantryProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-2xl font-bold text-gray-800">Pantry</h2>

      <div className="relative w-[350px] h-[600px]">
        {/* Pantry Body */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-amber-200 rounded-lg shadow-2xl border-4 border-amber-600">
          {/* Pantry Interior (visible when open) */}
          {isOpen && (
            <div className="absolute inset-4 bg-gradient-to-b from-orange-50 to-white rounded border-2 border-amber-400 p-6 overflow-hidden">
              {items.length === 0 ? (
                <div className="text-center text-gray-500 mt-20">
                  <p className="text-xl font-semibold">Empty</p>
                  <p className="text-sm mt-2">Your pantry is empty</p>
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-3 pt-4">
                  {items.map((item) => (
                    <button
                      key={item.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        onItemClick(item);
                      }}
                      className="flex flex-col items-center justify-center p-2 hover:bg-orange-100 rounded-lg transition group cursor-pointer"
                      title={item.name}
                    >
                      <span className="text-4xl group-hover:scale-110 transition">
                        {item.emoji}
                      </span>
                      <span className="text-xs text-gray-600 mt-1 truncate w-full text-center">
                        {item.name}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {/* Shelves */}
              <div className="absolute w-full left-0 h-0.5 bg-amber-400 top-1/4"></div>
              <div className="absolute w-full left-0 h-0.5 bg-amber-400 top-1/2"></div>
              <div className="absolute w-full left-0 h-0.5 bg-amber-400 top-3/4"></div>
            </div>
          )}
        </div>

        {/* Pantry Door */}
        <div
          className={`absolute inset-0 bg-gradient-to-br from-amber-700 to-amber-800 rounded-lg shadow-2xl border-4 border-amber-900 cursor-pointer transition-all duration-700 origin-left ${
            isOpen ? "rotate-y-[-120deg] translate-x-[-100%] opacity-70" : ""
          }`}
          style={{
            transformStyle: "preserve-3d",
            transform: isOpen
              ? "perspective(1200px) rotateY(-120deg)"
              : "perspective(1200px) rotateY(0deg)",
          }}
          onClick={() => setIsOpen(!isOpen)}
        >
          {/* Door Handle */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2 w-3 h-20 bg-yellow-600 rounded-full shadow-lg"></div>

          {/* Door Panel Details */}
          <div className="absolute inset-8 border-2 border-amber-600 rounded opacity-30"></div>
          <div className="absolute top-1/2 left-8 right-8 h-0.5 bg-amber-600 opacity-30"></div>
        </div>
      </div>

      {/* Instructions */}
      <p className="text-gray-600 text-sm mt-4">
        {isOpen ? "Click to close" : "Click to open"}
      </p>
    </div>
  );
}

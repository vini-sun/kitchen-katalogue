"use client";

import { useState, useRef } from "react";
import { Owner } from "../types/kitchen";

export type SortOption = "purchase-asc" | "expiration-asc" | "none";

interface SearchSortFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortOption: SortOption;
  onSortChange: (option: SortOption) => void;
  filterOwner: Owner | "all";
  onFilterChange: (owner: Owner | "all") => void;
}

const OWNERS: Owner[] = ["Roomie 1", "Roomie 2", "Roomie 3"];

export default function SearchSortFilter({
  searchQuery,
  onSearchChange,
  sortOption,
  onSortChange,
  filterOwner,
  onFilterChange,
}: SearchSortFilterProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ startX: number; startY: number; offsetX: number; offsetY: number }>({
    startX: 0,
    startY: 0,
    offsetX: 0,
    offsetY: 0,
  });

  const handleMouseDown = (e: React.MouseEvent) => {
    // Don't drag if clicking on input or select elements
    if ((e.target as HTMLElement).tagName === 'INPUT' || (e.target as HTMLElement).tagName === 'SELECT') {
      return;
    }

    setIsDragging(true);
    dragRef.current.startX = e.clientX;
    dragRef.current.startY = e.clientY;
    dragRef.current.offsetX = position.x;
    dragRef.current.offsetY = position.y;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;

    const deltaX = e.clientX - dragRef.current.startX;
    const deltaY = e.clientY - dragRef.current.startY;

    setPosition({
      x: dragRef.current.offsetX + deltaX,
      y: dragRef.current.offsetY + deltaY,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div
      className={`bg-gradient-to-br from-[#F5F0E8] to-[#E8DDD0] rounded-xl shadow-xl p-4 border-4 border-[#C5A028] ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        userSelect: 'none',
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <h3 className="text-sm font-bold text-[#5A8B68] mb-3 flex items-center gap-2" style={{ fontFamily: 'Georgia, serif' }}>
        <span className="cursor-move">⋮⋮</span>
        🔍 Search & Filter
      </h3>

      <div className="space-y-2">
        {/* Search */}
        <div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search items..."
            className="w-full px-3 py-2 text-sm border-2 border-[#C5A028] rounded-lg focus:ring-2 focus:ring-[#5A8B68] focus:border-[#5A8B68] bg-white cursor-text"
          />
        </div>

        {/* Sort */}
        <div>
          <select
            value={sortOption}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="w-full px-3 py-2 text-sm border-2 border-[#C5A028] rounded-lg focus:ring-2 focus:ring-[#5A8B68] focus:border-[#5A8B68] bg-white cursor-pointer"
          >
            <option value="none">Sort by...</option>
            <option value="purchase-asc">Purchase Date ↑</option>
            <option value="expiration-asc">Expiration ↑</option>
          </select>
        </div>

        {/* Filter by Owner */}
        <div>
          <select
            value={filterOwner}
            onChange={(e) => onFilterChange(e.target.value as Owner | "all")}
            className="w-full px-3 py-2 text-sm border-2 border-[#C5A028] rounded-lg focus:ring-2 focus:ring-[#5A8B68] focus:border-[#5A8B68] bg-white cursor-pointer"
          >
            <option value="all">All Roomies</option>
            {OWNERS.map((owner) => (
              <option key={owner} value={owner}>
                {owner}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

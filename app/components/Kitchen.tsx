"use client";

import { useState, useMemo } from "react";
import { KitchenItem, Owner, Location } from "../types/kitchen";
import SearchSortFilter, { SortOption } from "./SearchSortFilter";
import SinkArea from "./SinkArea";
import Pantry from "./Pantry";

interface KitchenProps {
  fridgeComponent: React.ReactNode;
  onItemClick: (item: KitchenItem) => void;
  allItems: KitchenItem[];
}

export default function Kitchen({ fridgeComponent, onItemClick, allItems }: KitchenProps) {
  // Search, Sort, Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState<SortOption>("none");
  const [filterOwner, setFilterOwner] = useState<Owner | "all">("all");

  // Filter and sort all items globally
  const filteredAndSortedItems = useMemo(() => {
    let result = [...allItems];

    // Filter by search query
    if (searchQuery) {
      result = result.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by owner
    if (filterOwner !== "all") {
      result = result.filter((item) => item.owner === filterOwner);
    }

    // Sort items
    if (sortOption === "purchase-asc") {
      result.sort((a, b) => {
        return new Date(a.purchaseDate).getTime() - new Date(b.purchaseDate).getTime();
      });
    } else if (sortOption === "expiration-asc") {
      result.sort((a, b) => {
        if (!a.expirationDate && !b.expirationDate) return 0;
        if (!a.expirationDate) return 1;
        if (!b.expirationDate) return -1;
        return new Date(a.expirationDate).getTime() - new Date(b.expirationDate).getTime();
      });
    }

    return result;
  }, [allItems, searchQuery, filterOwner, sortOption]);

  const fridgeItems = filteredAndSortedItems.filter((item) => item.location === "fridge");
  const pantryItems = filteredAndSortedItems.filter((item) => item.location === "pantry");

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-100 to-amber-200 relative overflow-hidden">
      {/* Kitchen Wall - Tile Pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(90deg, #94a3b8 1px, transparent 1px),
            linear-gradient(0deg, #94a3b8 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      ></div>

      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-3">
            Kitchen Inventory
          </h1>
          <p className="text-xl text-gray-700">
            Manage your fridge and pantry items
          </p>
        </div>

        {/* Global Search, Sort, Filter */}
        {allItems.length > 0 && (
          <div className="mb-8">
            <SearchSortFilter
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              sortOption={sortOption}
              onSortChange={setSortOption}
              filterOwner={filterOwner}
              onFilterChange={setFilterOwner}
            />
          </div>
        )}

        {/* Kitchen Counters and Appliances */}
        <div className="flex justify-center items-end gap-8 mb-8">
          {/* Pantry */}
          <div>
            <Pantry items={pantryItems} onItemClick={onItemClick} />
          </div>

          {/* Fridge - passed as prop */}
          <div>{fridgeComponent}</div>

          {/* Sink Area */}
          <div>
            <SinkArea />
          </div>
        </div>

        {/* Floor */}
        <div className="relative mt-12 h-32 bg-gradient-to-b from-stone-300 to-stone-400 rounded-t-3xl border-t-4 border-stone-500 shadow-2xl overflow-hidden">
          {/* Floor Tiles Pattern */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(90deg, #78716c 2px, transparent 2px),
                linear-gradient(0deg, #78716c 2px, transparent 2px)
              `,
              backgroundSize: "80px 80px",
            }}
          ></div>

          {/* Bathmats */}
          <div className="absolute bottom-0 left-1/4 -translate-x-1/2 w-24 h-16 bg-gradient-to-b from-red-600 to-red-700 rounded-lg shadow-lg border-2 border-red-800"></div>
          <div className="absolute bottom-0 right-1/4 translate-x-1/2 w-24 h-16 bg-gradient-to-b from-blue-600 to-blue-700 rounded-lg shadow-lg border-2 border-blue-800"></div>
        </div>

        {/* Item Count */}
        {allItems.length > 0 && (
          <div className="mt-8 flex justify-center gap-4">
            <div className="bg-slate-600 text-white px-6 py-3 rounded-full text-sm font-semibold shadow-lg">
              🧊 Fridge: {fridgeItems.length} items
            </div>
            <div className="bg-amber-600 text-white px-6 py-3 rounded-full text-sm font-semibold shadow-lg">
              🥫 Pantry: {pantryItems.length} items
            </div>
            <div className="bg-gray-700 text-white px-6 py-3 rounded-full text-sm font-semibold shadow-lg">
              📊 Total: {filteredAndSortedItems.length} of {allItems.length} displayed
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

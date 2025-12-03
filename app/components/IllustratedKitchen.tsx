"use client";

import { useState, useMemo } from "react";
import { KitchenItem, Owner } from "../types/kitchen";
import SearchSortFilter, { SortOption } from "./SearchSortFilter";
import DraggablePlant from "./DraggablePlant";

interface IllustratedKitchenProps {
  allItems: KitchenItem[];
  onItemClick: (item: KitchenItem) => void;
  onAddClick: () => void;
}

export default function IllustratedKitchen({ allItems, onItemClick, onAddClick }: IllustratedKitchenProps) {
  const [fridgeOpen, setFridgeOpen] = useState(false);
  const [pantryOpen, setPantryOpen] = useState(false);
  const [freezerOpen, setFreezerOpen] = useState(false);
  const [ovenOpen, setOvenOpen] = useState(false);
  const [ovenOn, setOvenOn] = useState(false);

  // Search, Sort, Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState<SortOption>("none");
  const [filterOwner, setFilterOwner] = useState<Owner | "all">("all");

  // Filter and sort all items globally
  const filteredAndSortedItems = useMemo(() => {
    let result = [...allItems];

    if (searchQuery) {
      result = result.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (filterOwner !== "all") {
      result = result.filter((item) => item.owner === filterOwner);
    }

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
  const freezerItems = filteredAndSortedItems.filter((item) => item.location === "freezer");

  return (
    <div className="min-h-screen w-full bg-[#E8D7B8] relative overflow-auto flex flex-col">
      {/* Title */}
      <div className="absolute top-6 left-6 z-50">
        <h1 className="text-3xl font-bold text-[#5A8B68] drop-shadow-lg" style={{ fontFamily: 'Georgia, serif' }}>
          Kitchen Katalogue
        </h1>
      </div>

      {/* Window with Green Awning */}
      <div className="absolute top-4 left-1/4 w-80 z-10">
        {/* Awning */}
        <div className="relative">
          <div className="h-8 bg-gradient-to-b from-[#8B6F47] to-[#A0826D] rounded-t-lg"></div>
          <div className="relative h-24 bg-gradient-to-b from-[#6B9E78] to-[#5A8B68] rounded-b-3xl shadow-xl overflow-hidden">
            {/* Awning scallops */}
            <div className="absolute bottom-0 left-0 right-0 h-12 flex">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="flex-1 bg-gradient-to-b from-[#5A8B68] to-[#4A7B58] rounded-b-full"
                  style={{ marginLeft: i > 0 ? '-4px' : '0' }}
                ></div>
              ))}
            </div>
          </div>
        </div>
        {/* Window */}
        <div className="mt-2 bg-gradient-to-br from-[#F5F0E8] to-[#E8DDD0] rounded-lg p-3 shadow-lg border-4 border-[#A0826D]">
          <div className="grid grid-cols-2 gap-2">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-24 bg-gradient-to-br from-blue-50 to-blue-100 opacity-60 rounded border-2 border-[#A0826D]"
              ></div>
            ))}
          </div>
        </div>
      </div>

      {/* Pendant Light */}
      <div className="absolute top-4 right-1/3 z-20">
        <div className="flex flex-col items-center">
          <div className="w-1 h-16 bg-gray-800"></div>
          <div className="w-16 h-16 bg-gradient-to-b from-gray-700 to-gray-900 rounded-full border-4 border-gray-800 shadow-lg"></div>
          <div className="w-20 h-12 bg-gradient-to-b from-gray-600 to-gray-800 rounded-b-full opacity-90"></div>
        </div>
      </div>

      {/* Wall Decorations */}
      <div className="absolute top-32 left-12 z-10">
        {/* Picture Frame */}
        <div className="w-24 h-32 bg-white p-3 shadow-xl border-4 border-gray-300">
          <div className="w-full h-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center text-5xl">
            🌿
          </div>
        </div>
        {/* Potted Plant */}
        <div className="mt-4">
          <DraggablePlant
            emoji="🌿"
            potColor="from-blue-400 to-blue-600"
          />
        </div>
      </div>

      {/* Search/Filter Bar - Top Right */}
      {allItems.length > 0 && (
        <div className="fixed top-16 right-64 z-40 w-56">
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

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col justify-between pt-[450px] pb-0">
        {/* Kitchen Counter and Appliances */}
        <div className="relative">
          {/* Yellow Counter Top */}
          <div className="h-80 bg-gradient-to-b from-[#F4C430] to-[#DAA520] relative shadow-2xl border-t-4 border-[#C5A028]">
            {/* Counter Surface Detail */}
            <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-[#FFD700] to-transparent opacity-50"></div>

            {/* Left: Yellow Pantry Cabinets */}
            <div className="absolute left-8 top-4 w-64 h-56">
              <div
                className="w-full h-full bg-gradient-to-br from-[#F4C430] to-[#DAA520] rounded-lg shadow-xl border-4 border-[#C5A028] cursor-pointer relative"
                onClick={() => setPantryOpen(!pantryOpen)}
              >
                {/* Cabinet Doors */}
                <div className="absolute inset-3 grid grid-cols-2 gap-2">
                  {[0, 1].map((i) => (
                    <div key={i} className="bg-gradient-to-br from-[#F4C430] to-[#C5A028] rounded border-2 border-[#B8941F] flex items-center justify-center">
                      <div className="w-2 h-8 bg-[#8B7020] rounded-full"></div>
                    </div>
                  ))}
                </div>

                {/* Pantry Items when open */}
                {pantryOpen && (
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg z-10 p-4 grid grid-cols-3 gap-2 overflow-auto">
                    {pantryItems.length === 0 ? (
                      <div className="col-span-3 text-center text-sm text-gray-500">Empty Pantry</div>
                    ) : (
                      pantryItems.map((item) => (
                        <button
                          key={item.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            onItemClick(item);
                          }}
                          className="flex flex-col items-center p-1 hover:bg-amber-100 rounded transition"
                          title={item.name}
                        >
                          <span className="text-3xl">{item.emoji}</span>
                          <span className="text-xs truncate w-full text-center">{item.name}</span>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
              <p className="text-center text-xs text-gray-700 mt-1">
                Pantry {pantryOpen ? "(Open)" : "(Click to open)"}
              </p>
            </div>

            {/* Below Window: White Oven */}
            <div className="absolute left-1/4 top-8 w-64 h-64">
              <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg shadow-xl border-4 border-gray-300 relative">
                {/* Control Panel at Top */}
                <div className="p-3 border-b-2 border-gray-300">
                  <div className="flex gap-3 justify-center items-center">
                    <button
                      onClick={() => setOvenOn(!ovenOn)}
                      className={`w-8 h-8 rounded-full border-2 border-gray-400 transition-all duration-300 cursor-pointer hover:scale-110 ${
                        ovenOn ? 'bg-orange-400 shadow-lg shadow-orange-300' : 'bg-gray-300'
                      }`}
                      title="Temperature Dial"
                    />
                    <button
                      onClick={() => setOvenOn(!ovenOn)}
                      className={`w-8 h-8 rounded-full border-2 border-gray-400 transition-all duration-300 cursor-pointer hover:scale-110 ${
                        ovenOn ? 'bg-orange-400 shadow-lg shadow-orange-300' : 'bg-gray-300'
                      }`}
                      title="Timer Dial"
                    />
                    <button
                      onClick={() => setOvenOn(!ovenOn)}
                      className={`w-8 h-8 rounded-full border-2 border-gray-400 transition-all duration-300 cursor-pointer hover:scale-110 ${
                        ovenOn ? 'bg-orange-400 shadow-lg shadow-orange-300' : 'bg-gray-300'
                      }`}
                      title="Function Dial"
                    />
                    <div className={`w-20 h-6 rounded flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                      ovenOn ? 'bg-red-600 text-white' : 'bg-blue-900 text-white'
                    }`}>
                      {ovenOn ? 'ON 🔥' : 'OFF'}
                    </div>
                  </div>
                </div>

                {/* Main Oven Door with Window */}
                <div
                  onClick={() => setOvenOpen(!ovenOpen)}
                  className={`mx-4 mt-4 mb-4 h-40 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg border-3 border-gray-400 relative shadow-inner cursor-pointer transition-all duration-700 ease-out ${
                    ovenOpen ? 'transform origin-top rotate-x-45' : ''
                  }`}
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: ovenOpen ? 'perspective(800px) rotateX(45deg) translateY(20px)' : 'perspective(800px) rotateX(0deg)',
                  }}
                >
                  {/* Oven Window */}
                  <div className={`mx-4 mt-4 h-24 rounded border-2 border-gray-500 flex items-center justify-center transition-all duration-500 ${
                    ovenOn
                      ? 'bg-gradient-to-br from-orange-600 via-red-600 to-orange-700 shadow-lg shadow-orange-400'
                      : 'bg-gradient-to-br from-blue-900 via-blue-700 to-blue-900 opacity-80'
                  }`}>
                    <span className={`text-4xl transition-all duration-500 ${
                      ovenOn ? 'opacity-100 animate-pulse' : 'opacity-70'
                    }`}>
                      🔥
                    </span>
                  </div>

                  {/* Door Handle */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-32 h-3 bg-gradient-to-b from-gray-400 to-gray-600 rounded-full shadow-lg"></div>
                </div>

                {/* Oven Interior (visible when door is open) */}
                {ovenOpen && (
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-56 h-40 bg-gradient-to-b from-gray-600 to-gray-800 rounded-b-lg animate-fade-in border-4 border-gray-700 shadow-inner overflow-hidden">
                    {/* Back Wall */}
                    <div className="absolute inset-2 bg-gradient-to-b from-gray-500 to-gray-600 rounded"></div>

                    {/* Top Heating Element */}
                    <div className={`absolute top-3 left-1/2 -translate-x-1/2 w-40 h-2 rounded-full transition-all duration-500 ${
                      ovenOn
                        ? 'bg-gradient-to-r from-orange-600 via-red-600 to-orange-600 shadow-lg shadow-orange-500'
                        : 'bg-gray-700'
                    }`}>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"></div>
                    </div>

                    {/* Oven Racks */}
                    <div className="absolute top-12 left-4 right-4">
                      {/* Top Rack */}
                      <div className="h-1 bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 rounded-full mb-3 shadow-md relative">
                        {/* Rack bars */}
                        <div className="absolute inset-0 flex justify-around">
                          {[...Array(8)].map((_, i) => (
                            <div key={i} className="w-px h-full bg-gray-500 opacity-50"></div>
                          ))}
                        </div>
                      </div>

                      {/* Bottom Rack */}
                      <div className="h-1 bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 rounded-full shadow-md relative mt-6">
                        {/* Rack bars */}
                        <div className="absolute inset-0 flex justify-around">
                          {[...Array(8)].map((_, i) => (
                            <div key={i} className="w-px h-full bg-gray-500 opacity-50"></div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Heating Element */}
                    <div className={`absolute bottom-2 left-1/2 -translate-x-1/2 w-40 h-2 rounded-full transition-all duration-500 ${
                      ovenOn
                        ? 'bg-gradient-to-r from-orange-600 via-red-600 to-orange-600 shadow-lg shadow-orange-500'
                        : 'bg-gray-700'
                    }`}>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"></div>
                    </div>

                    {/* Heat Glow Effect when oven is on */}
                    {ovenOn && (
                      <div className="absolute inset-0 bg-gradient-to-t from-orange-900/20 via-red-900/10 to-orange-900/20 animate-pulse"></div>
                    )}
                  </div>
                )}
              </div>
              <p className="text-center text-xs text-gray-700 mt-1">
                Oven {ovenOpen ? "(Click door to close)" : "(Click door to open)"} • {ovenOn ? "ON" : "OFF"}
              </p>
            </div>

            {/* Right-Center: Yellow Freezer */}
            <div className="absolute right-80 -top-48 w-64 h-[400px]">
              <div
                className="w-full h-full bg-gradient-to-br from-[#F4C430] to-[#DAA520] rounded-xl shadow-2xl border-4 border-[#C5A028] cursor-pointer relative overflow-hidden"
                onClick={() => !freezerOpen && setFreezerOpen(true)}
              >
                {/* Freezer Single Door */}
                <div
                  className={`absolute inset-3 bg-gradient-to-br from-[#FFD700] to-[#DAA520] rounded-lg border-2 border-[#B8941F] transition-all duration-700 ease-out origin-right ${
                    freezerOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: freezerOpen ? 'perspective(1000px) rotateY(-90deg)' : 'perspective(1000px) rotateY(0deg)',
                  }}
                >
                  {/* Handle on right side */}
                  <div className="absolute top-1/2 right-4 -translate-y-1/2 w-2 h-20 bg-[#8B7020] rounded-full shadow-lg"></div>

                  {/* Door panel details */}
                  <div className="absolute inset-6 border-2 border-[#DAA520] rounded opacity-20"></div>
                </div>

                {/* Freezer Items when open */}
                {freezerOpen && (
                  <div
                    className="absolute inset-0 bg-gradient-to-b from-blue-50 to-blue-100 rounded-xl z-10 p-6 grid grid-cols-3 gap-2 overflow-auto animate-fade-in"
                    onClick={(e) => {
                      e.stopPropagation();
                      setFreezerOpen(false);
                    }}
                  >
                    {freezerItems.length === 0 ? (
                      <div className="col-span-3 text-center text-sm text-gray-500 mt-20">
                        Empty Freezer
                        <p className="text-xs mt-2">Click to close</p>
                      </div>
                    ) : (
                      freezerItems.map((item) => (
                        <button
                          key={item.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            onItemClick(item);
                          }}
                          className="flex flex-col items-center p-2 hover:bg-blue-200 rounded transition"
                          title={item.name}
                        >
                          <span className="text-3xl">{item.emoji}</span>
                          <span className="text-xs truncate w-full text-center">{item.name}</span>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
              <p className="text-center text-xs text-gray-700 mt-1">
                Freezer {freezerOpen ? "(Click inside to close)" : "(Click to open)"}
              </p>
            </div>

            {/* Right: Yellow Fridge */}
            <div className="absolute right-8 -top-48 w-64 h-[400px]">
              <div
                className="w-full h-full bg-gradient-to-br from-[#F4C430] to-[#DAA520] rounded-xl shadow-2xl border-4 border-[#C5A028] cursor-pointer relative overflow-hidden"
                onClick={() => !fridgeOpen && setFridgeOpen(true)}
              >
                {/* Fridge Single Door */}
                <div
                  className={`absolute inset-3 bg-gradient-to-br from-[#FFD700] to-[#DAA520] rounded-lg border-2 border-[#B8941F] transition-all duration-700 ease-out origin-left ${
                    fridgeOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: fridgeOpen ? 'perspective(1000px) rotateY(90deg)' : 'perspective(1000px) rotateY(0deg)',
                  }}
                >
                  {/* Handle on left side */}
                  <div className="absolute top-1/2 left-4 -translate-y-1/2 w-2 h-20 bg-[#8B7020] rounded-full shadow-lg"></div>

                  {/* Door panel details */}
                  <div className="absolute inset-6 border-2 border-[#DAA520] rounded opacity-20"></div>
                </div>

                {/* Fridge Items when open */}
                {fridgeOpen && (
                  <div
                    className="absolute inset-0 bg-gradient-to-b from-yellow-50 to-white rounded-xl z-10 p-6 grid grid-cols-3 gap-2 overflow-auto animate-fade-in"
                    onClick={(e) => {
                      e.stopPropagation();
                      setFridgeOpen(false);
                    }}
                  >
                    {fridgeItems.length === 0 ? (
                      <div className="col-span-3 text-center text-sm text-gray-500 mt-20">
                        Empty Fridge
                        <p className="text-xs mt-2">Click to close</p>
                      </div>
                    ) : (
                      fridgeItems.map((item) => (
                        <button
                          key={item.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            onItemClick(item);
                          }}
                          className="flex flex-col items-center p-2 hover:bg-yellow-100 rounded transition"
                          title={item.name}
                        >
                          <span className="text-3xl">{item.emoji}</span>
                          <span className="text-xs truncate w-full text-center">{item.name}</span>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
              <p className="text-center text-xs text-gray-700 mt-1">
                Fridge {fridgeOpen ? "(Click inside to close)" : "(Click to open)"}
              </p>
            </div>

            {/* Right Bottom: Potted Plant */}
            <div className="absolute right-16 bottom-4">
              <DraggablePlant
                emoji="🌿"
                potColor="from-orange-300 to-orange-500"
              />
            </div>
          </div>

          {/* Light Blue Floor */}
          <div className="h-32 bg-gradient-to-b from-[#B8D8D8] to-[#9DC4C4] relative">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-10"></div>
          </div>
        </div>
      </div>

      {/* Floating Add Button */}
      <button
        onClick={onAddClick}
        className="fixed bottom-8 left-8 z-50 w-16 h-16 bg-green-600 text-white rounded-full hover:bg-green-700 font-bold shadow-2xl transition flex items-center justify-center text-3xl hover:scale-110"
        title="Add Item"
      >
        +
      </button>

      {/* Item Count Display */}
      {allItems.length > 0 && (
        <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
          <div className="bg-[#F4C430] text-gray-900 px-4 py-2 rounded-full text-sm font-bold shadow-lg border-2 border-[#C5A028]">
            🧊 Fridge: {fridgeItems.length}
          </div>
          <div className="bg-[#F4C430] text-gray-900 px-4 py-2 rounded-full text-sm font-bold shadow-lg border-2 border-[#C5A028]">
            ❄️ Freezer: {freezerItems.length}
          </div>
          <div className="bg-[#F4C430] text-gray-900 px-4 py-2 rounded-full text-sm font-bold shadow-lg border-2 border-[#C5A028]">
            🥫 Pantry: {pantryItems.length}
          </div>
          <div className="bg-gray-700 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
            📊 {filteredAndSortedItems.length}/{allItems.length}
          </div>
        </div>
      )}
    </div>
  );
}

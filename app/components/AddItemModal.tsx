"use client";

import { useState } from "react";
import { KitchenItem, Owner, Location } from "../types/kitchen";

interface AddItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (item: Omit<KitchenItem, "id">) => void;
}

// Common food emojis for selection
const FOOD_EMOJIS = [
  "🥛", "🧈", "🧀", "🥚", "🍖", "🍗", "🥓", "🍕",
  "🥗", "🥬", "🥦", "🥕", "🍅", "🫐", "🍓", "🍎",
  "🍊", "🍋", "🍌", "🍇", "🥤", "🧃", "🍷", "🍺",
  "🥫", "🍯", "🍞", "🥖", "🥐", "🧁", "🍰", "🎂"
];

const OWNERS: Owner[] = ["Roomie 1", "Roomie 2", "Roomie 3"];
const LOCATIONS: Location[] = ["fridge", "pantry", "freezer"];

export default function AddItemModal({ isOpen, onClose, onAdd }: AddItemModalProps) {
  const [name, setName] = useState("");
  const [purchaseDate, setPurchaseDate] = useState("");
  const [openingDate, setOpeningDate] = useState("");
  const [expirationDate, setExpirationDate] = useState("");
  const [selectedEmoji, setSelectedEmoji] = useState("🥛");
  const [owner, setOwner] = useState<Owner>("Roomie 1");
  const [location, setLocation] = useState<Location>("fridge");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !purchaseDate) {
      alert("Please enter item name and purchase date");
      return;
    }

    onAdd({
      name,
      purchaseDate,
      openingDate: openingDate || undefined,
      expirationDate: expirationDate || undefined,
      emoji: selectedEmoji,
      owner,
      location,
    });

    // Reset form
    setName("");
    setPurchaseDate("");
    setOpeningDate("");
    setExpirationDate("");
    setSelectedEmoji("🥛");
    setOwner("Roomie 1");
    setLocation("fridge");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Add Item</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Emoji Selection */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Select Icon
            </label>
            <div className="grid grid-cols-8 gap-2 max-h-32 overflow-y-auto p-2 border rounded">
              {FOOD_EMOJIS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setSelectedEmoji(emoji)}
                  className={`text-2xl p-2 rounded hover:bg-gray-100 transition ${
                    selectedEmoji === emoji ? "bg-blue-100 ring-2 ring-blue-500" : ""
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          {/* Item Name */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Item Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., Milk, Eggs, Cheese"
              required
            />
          </div>

          {/* Purchase Date */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Date of Purchase *
            </label>
            <input
              type="date"
              value={purchaseDate}
              onChange={(e) => setPurchaseDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {/* Opening Date */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Date of Opening (Optional)
            </label>
            <input
              type="date"
              value={openingDate}
              onChange={(e) => setOpeningDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Expiration Date */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Expiration Date (Optional)
            </label>
            <input
              type="date"
              value={expirationDate}
              onChange={(e) => setExpirationDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Owner */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Owner *
            </label>
            <select
              value={owner}
              onChange={(e) => setOwner(e.target.value as Owner)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              required
            >
              {OWNERS.map((ownerOption) => (
                <option key={ownerOption} value={ownerOption}>
                  {ownerOption}
                </option>
              ))}
            </select>
          </div>

          {/* Location */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Location *
            </label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value as Location)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              required
            >
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc.charAt(0).toUpperCase() + loc.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-semibold transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-semibold transition"
            >
              Add Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

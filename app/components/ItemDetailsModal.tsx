"use client";

import { useState, useEffect } from "react";
import { KitchenItem, Owner, Location } from "../types/kitchen";

interface ItemDetailsModalProps {
  item: KitchenItem | null;
  isOpen: boolean;
  onClose: () => void;
  onRemove: (id: string) => void;
  onEdit: (id: string, updates: Omit<KitchenItem, "id">) => void;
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

export default function ItemDetailsModal({
  item,
  isOpen,
  onClose,
  onRemove,
  onEdit,
}: ItemDetailsModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");
  const [purchaseDate, setPurchaseDate] = useState("");
  const [openingDate, setOpeningDate] = useState("");
  const [expirationDate, setExpirationDate] = useState("");
  const [selectedEmoji, setSelectedEmoji] = useState("🥛");
  const [owner, setOwner] = useState<Owner>("Roomie 1");
  const [location, setLocation] = useState<Location>("fridge");

  // Initialize form fields when item changes
  useEffect(() => {
    if (item) {
      setName(item.name);
      setPurchaseDate(item.purchaseDate);
      setOpeningDate(item.openingDate || "");
      setExpirationDate(item.expirationDate || "");
      setSelectedEmoji(item.emoji);
      setOwner(item.owner);
      setLocation(item.location);
      setIsEditing(false);
    }
  }, [item]);

  if (!isOpen || !item) return null;

  const formatDate = (dateString?: string) => {
    if (!dateString) return "Not specified";
    // Parse the date string as local time to avoid timezone issues
    const [year, month, day] = dateString.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleRemove = () => {
    if (confirm(`Are you sure you want to remove ${item.name}?`)) {
      onRemove(item.id);
      onClose();
    }
  };

  const handleSave = () => {
    if (!name || !purchaseDate) {
      alert("Please enter item name and purchase date");
      return;
    }

    onEdit(item.id, {
      name,
      purchaseDate,
      openingDate: openingDate || undefined,
      expirationDate: expirationDate || undefined,
      emoji: selectedEmoji,
      owner,
      location,
    });

    setIsEditing(false);
  };

  const handleCancel = () => {
    // Reset to original values
    setName(item.name);
    setPurchaseDate(item.purchaseDate);
    setOpeningDate(item.openingDate || "");
    setExpirationDate(item.expirationDate || "");
    setSelectedEmoji(item.emoji);
    setOwner(item.owner);
    setLocation(item.location);
    setIsEditing(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-3">
            <span className="text-5xl">{isEditing ? selectedEmoji : item.emoji}</span>
            <h2 className="text-2xl font-bold text-gray-800">
              {isEditing ? "Edit Item" : item.name}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        {isEditing ? (
          // Edit Mode
          <div className="space-y-4">
            {/* Emoji Selection */}
            <div>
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
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Item Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Purchase Date */}
            <div>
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
            <div>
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
            <div>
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
            <div>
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
            <div>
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

            {/* Edit Mode Buttons */}
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleCancel}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-semibold transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-semibold transition"
              >
                Save Changes
              </button>
            </div>
          </div>
        ) : (
          // View Mode
          <>
            <div className="space-y-4">
              {/* Purchase Date */}
              <div className="border-b pb-3">
                <p className="text-sm font-semibold text-gray-600 mb-1">
                  Date of Purchase
                </p>
                <p className="text-gray-800">{formatDate(item.purchaseDate)}</p>
              </div>

              {/* Opening Date */}
              <div className="border-b pb-3">
                <p className="text-sm font-semibold text-gray-600 mb-1">
                  Date of Opening
                </p>
                <p className="text-gray-800">{formatDate(item.openingDate)}</p>
              </div>

              {/* Expiration Date */}
              <div className="border-b pb-3">
                <p className="text-sm font-semibold text-gray-600 mb-1">
                  Expiration Date
                </p>
                <p className="text-gray-800">{formatDate(item.expirationDate)}</p>
              </div>

              {/* Owner */}
              <div className="border-b pb-3">
                <p className="text-sm font-semibold text-gray-600 mb-1">
                  Owner
                </p>
                <p className="text-gray-800">{item.owner}</p>
              </div>

              {/* Location */}
              <div className="border-b pb-3">
                <p className="text-sm font-semibold text-gray-600 mb-1">
                  Location
                </p>
                <p className="text-gray-800 capitalize">{item.location}</p>
              </div>
            </div>

            {/* View Mode Buttons */}
            <div className="flex gap-3 mt-6">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-semibold transition"
              >
                Close
              </button>
              <button
                onClick={() => setIsEditing(true)}
                className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-semibold transition"
              >
                Edit Item
              </button>
              <button
                onClick={handleRemove}
                className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 font-semibold transition"
              >
                Remove
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

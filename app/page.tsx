"use client";

import { useState } from "react";
import { KitchenItem } from "./types/kitchen";
import IllustratedKitchen from "./components/IllustratedKitchen";
import AddItemModal from "./components/AddItemModal";
import ItemDetailsModal from "./components/ItemDetailsModal";

export default function Home() {
  const [allItems, setAllItems] = useState<KitchenItem[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<KitchenItem | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const handleAddItem = (newItem: Omit<KitchenItem, "id">) => {
    const item: KitchenItem = {
      ...newItem,
      id: Date.now().toString(),
    };
    setAllItems([...allItems, item]);
  };

  const handleRemoveItem = (id: string) => {
    setAllItems(allItems.filter((item) => item.id !== id));
  };

  const handleEditItem = (id: string, updates: Omit<KitchenItem, "id">) => {
    const updatedItem = { ...updates, id };
    setAllItems(
      allItems.map((item) =>
        item.id === id ? updatedItem : item
      )
    );
    // Also update selectedItem if it's the item being edited
    if (selectedItem?.id === id) {
      setSelectedItem(updatedItem);
    }
  };

  const handleItemClick = (item: KitchenItem) => {
    setSelectedItem(item);
    setShowDetailsModal(true);
  };

  return (
    <>
      <IllustratedKitchen
        allItems={allItems}
        onItemClick={handleItemClick}
        onAddClick={() => setShowAddModal(true)}
      />

      {/* Modals */}
      <AddItemModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddItem}
      />

      <ItemDetailsModal
        item={selectedItem}
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        onRemove={handleRemoveItem}
        onEdit={handleEditItem}
      />
    </>
  );
}

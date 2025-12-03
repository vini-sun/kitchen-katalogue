export type Owner = "Roomie 1" | "Roomie 2" | "Roomie 3";
export type Location = "fridge" | "pantry" | "freezer";

export interface KitchenItem {
  id: string;
  name: string;
  purchaseDate: string;
  openingDate?: string;
  expirationDate?: string;
  emoji: string; // Visual representation
  owner: Owner;
  location: Location;
}

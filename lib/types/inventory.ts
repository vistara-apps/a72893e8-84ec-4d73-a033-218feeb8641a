export interface InventoryItem {
  itemId: string;
  itemName: string;
  itemType: 'accessory' | 'background' | 'cosmetic';
  imageUrl: string;
  description: string;
}


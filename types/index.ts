export interface User {
  userId: string; // Telegram ID
  petIds: string[];
  creationDate: Date;
}

export interface Pet {
  petId: string;
  ownerUserId: string;
  name: string;
  description: string;
  imageUrl: string;
  traits: string[];
  personality: string;
  creationDate: Date;
  lastFed: Date;
  happinessLevel: number; // 0-100
}

export interface Challenge {
  challengeId: string;
  name: string;
  description: string;
  startTime: Date;
  endTime: Date;
  goalType: 'feeding' | 'playing' | 'happiness';
  goalValue: number;
  participants: string[]; // Pet IDs
  leaderboard: Array<{
    petId: string;
    score: number;
    rank: number;
  }>;
}

export interface InventoryItem {
  itemId: string;
  itemName: string;
  itemType: 'accessory' | 'background' | 'cosmetic';
  imageUrl: string;
  description: string;
}

export interface TelegramUser {
  id: number;
  first_name?: string;
  last_name?: string;
  username?: string;
}

export interface TelegramMessage {
  message_id: number;
  from: TelegramUser;
  chat: {
    id: number;
    type: string;
  };
  text?: string;
  date: number;
}

export interface TelegramUpdate {
  update_id: number;
  message?: TelegramMessage;
  callback_query?: {
    id: string;
    from: TelegramUser;
    message: TelegramMessage;
    data: string;
  };
}

export interface AIPetGenerationRequest {
  style?: string;
  archetype?: string;
  customPrompt?: string;
}

export interface AIPetGenerationResponse {
  imageUrl: string;
  name: string;
  description: string;
  traits: string[];
  personality: string;
}

export interface CareAction {
  type: 'feed' | 'play' | 'clean';
  timestamp: Date;
  effect: number; // Happiness increase
}


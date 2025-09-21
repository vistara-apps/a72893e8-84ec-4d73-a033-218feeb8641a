export interface Pet {
  petId: string;
  ownerUserId: string;
  name: string;
  description: string;
  imageUrl: string;
  traits: string[];
  personality: string;
  creationDate: Date;
  lastFed: Date | null;
  happinessLevel: number; // 0-100
}


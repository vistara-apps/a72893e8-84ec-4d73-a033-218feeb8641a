export interface Challenge {
  challengeId: string;
  name: string;
  description: string;
  startTime: Date;
  endTime: Date;
  goalType: 'happiness' | 'care_streak' | 'social_interactions';
  goalValue: number;
  participants: string[]; // Pet IDs
  leaderboard: Array<{
    petId: string;
    score: number;
    rank: number;
  }>;
}


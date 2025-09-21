import { NextRequest, NextResponse } from 'next/server';

// Mock database - in production, use a real database
let challenges: any[] = [
  {
    challengeId: 'challenge_1',
    name: 'Happy Pets Week',
    description: 'Keep your pets happy for 7 days straight!',
    startTime: new Date(),
    endTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    goalType: 'happiness',
    goalValue: 80,
    participants: [],
    leaderboard: []
  },
  {
    challengeId: 'challenge_2',
    name: 'Care Champions',
    description: 'Perform care actions for your pets 10 times this week.',
    startTime: new Date(),
    endTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    goalType: 'care_streak',
    goalValue: 10,
    participants: [],
    leaderboard: []
  }
];

export async function GET() {
  try {
    // Return active challenges (not ended yet)
    const activeChallenges = challenges.filter(c => new Date(c.endTime) > new Date());

    return NextResponse.json(activeChallenges);
  } catch (error) {
    console.error('Error fetching active challenges:', error);
    return NextResponse.json({ error: 'Failed to fetch challenges' }, { status: 500 });
  }
}


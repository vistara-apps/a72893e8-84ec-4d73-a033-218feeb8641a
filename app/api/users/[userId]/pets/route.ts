import { NextRequest, NextResponse } from 'next/server';

// Mock database - in production, use a real database
let pets: any[] = [];

export async function GET(
  request: NextRequest,
  { params }: { params: { userId: string } }
) {
  try {
    const userId = params.userId;

    // Find user's pets
    const userPets = pets.filter(p => p.ownerUserId === userId);

    return NextResponse.json(userPets);
  } catch (error) {
    console.error('Error fetching user pets:', error);
    return NextResponse.json({ error: 'Failed to fetch pets' }, { status: 500 });
  }
}


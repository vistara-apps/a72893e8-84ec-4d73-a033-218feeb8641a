import { NextRequest, NextResponse } from 'next/server';

// Mock database - in production, use a real database
let pets: any[] = [];

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { action, userId } = await request.json();
    const petId = params.id;

    // Find pet in mock database
    const petIndex = pets.findIndex(p => p.petId === petId && p.ownerUserId === userId);

    if (petIndex === -1) {
      return NextResponse.json({ error: 'Pet not found' }, { status: 404 });
    }

    const pet = pets[petIndex];
    let message = '';
    let happinessIncrease = 0;

    switch (action) {
      case 'feed':
        pet.lastFed = new Date();
        happinessIncrease = 15;
        message = `🍎 You fed ${pet.name}! They look happy and satisfied.`;
        break;
      case 'play':
        happinessIncrease = 20;
        message = `🎾 You played with ${pet.name}! They're having so much fun!`;
        break;
      case 'clean':
        happinessIncrease = 10;
        message = `🧽 You cleaned ${pet.name}! They feel fresh and comfortable.`;
        break;
      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
    }

    // Update happiness level
    pet.happinessLevel = Math.min(100, pet.happinessLevel + happinessIncrease);

    // Update pet in mock database
    pets[petIndex] = pet;

    return NextResponse.json({
      message,
      pet: {
        petId: pet.petId,
        name: pet.name,
        happinessLevel: pet.happinessLevel,
        lastFed: pet.lastFed
      }
    });
  } catch (error) {
    console.error('Error performing care action:', error);
    return NextResponse.json({ error: 'Failed to perform care action' }, { status: 500 });
  }
}


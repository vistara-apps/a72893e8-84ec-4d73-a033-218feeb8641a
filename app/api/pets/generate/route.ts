import { NextRequest, NextResponse } from 'next/server';
import { generatePetPersonality, generatePetBackstory } from '@/lib/ai/openai';
import { generatePetImage, generatePetImagePrompt } from '@/lib/ai/stability';
import { Pet } from '@/lib/types';

// Mock database - in production, use a real database
let pets: Pet[] = [];
let petCounter = 1;

const petTraits = [
  'fluffy tail', 'sparkly eyes', 'colorful fur', 'playful ears',
  'magical aura', 'curious whiskers', 'soft paws', 'bright smile'
];

const petNames = [
  'Whiskers', 'Sparkle', 'Luna', 'Max', 'Bella', 'Charlie', 'Daisy', 'Oliver',
  'Coco', 'Buddy', 'Lily', 'Rocky', 'Milo', 'Zoe', 'Teddy', 'Nala'
];

export async function POST(request: NextRequest) {
  try {
    const { userId } = await request.json();

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    // Generate random traits
    const numTraits = Math.floor(Math.random() * 3) + 2; // 2-4 traits
    const selectedTraits = petTraits
      .sort(() => 0.5 - Math.random())
      .slice(0, numTraits);

    // Generate pet name
    const petName = petNames[Math.floor(Math.random() * petNames.length)];

    // Generate AI content
    const [personality, backstory, imageUrl] = await Promise.all([
      generatePetPersonality(),
      generatePetBackstory(petName, selectedTraits),
      generatePetImage(generatePetImagePrompt(selectedTraits))
    ]);

    // Create pet object
    const newPet: Pet = {
      petId: `pet_${petCounter++}`,
      ownerUserId: userId,
      name: petName,
      description: backstory,
      imageUrl,
      traits: selectedTraits,
      personality,
      creationDate: new Date(),
      lastFed: null,
      happinessLevel: 50, // Start at neutral happiness
    };

    // Save to mock database
    pets.push(newPet);

    return NextResponse.json(newPet);
  } catch (error) {
    console.error('Error generating pet:', error);
    return NextResponse.json({ error: 'Failed to generate pet' }, { status: 500 });
  }
}


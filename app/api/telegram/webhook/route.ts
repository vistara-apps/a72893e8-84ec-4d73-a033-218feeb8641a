import { NextRequest, NextResponse } from 'next/server';
import { sendMessage, sendPhoto, sendInlineKeyboard } from '@/lib/telegram';

export async function POST(request: NextRequest) {
  try {
    const update = await request.json();

    if (update.message) {
      const chatId = update.message.chat.id;
      const text = update.message.text;
      const userId = update.message.from.id.toString();

      // Handle different commands
      if (text === '/start') {
        await sendMessage(chatId, 'Welcome to Petamorph! 🐾\n\nUse /createpet to generate your first AI pet!\nUse /care to take care of your pets.\nUse /challenges to see community challenges.');
      } else if (text === '/createpet') {
        await handleCreatePet(chatId, userId);
      } else if (text === '/care') {
        await handleCare(chatId, userId);
      } else if (text === '/challenges') {
        await handleChallenges(chatId);
      } else if (text.startsWith('/pet_')) {
        await handlePetAction(chatId, text, userId);
      }
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

async function handleCreatePet(chatId: number, userId: string) {
  try {
    // Call pet generation API
    const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/pets/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId })
    });

    if (!response.ok) {
      throw new Error('Failed to generate pet');
    }

    const pet = await response.json();

    // Send pet image and details
    await sendPhoto(chatId, pet.imageUrl, {
      caption: `🎉 Your new pet: ${pet.name}!\n\n${pet.description}\n\nPersonality: ${pet.personality}\n\nUse /care to take care of your pet!`
    });

  } catch (error) {
    console.error('Error creating pet:', error);
    await sendMessage(chatId, 'Sorry, there was an error creating your pet. Please try again later.');
  }
}

async function handleCare(chatId: number, userId: string) {
  try {
    // Get user's pets
    const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/users/${userId}/pets`);
    const pets = await response.json();

    if (pets.length === 0) {
      await sendMessage(chatId, 'You don\'t have any pets yet! Use /createpet to get your first pet.');
      return;
    }

    // Create inline keyboard for pet selection
    const keyboard = pets.map((pet: any) => [{
      text: `${pet.name} (Happiness: ${pet.happinessLevel})`,
      callback_data: `/pet_care_${pet.petId}`
    }]);

    await sendInlineKeyboard(chatId, 'Choose a pet to care for:', keyboard);

  } catch (error) {
    console.error('Error handling care:', error);
    await sendMessage(chatId, 'Sorry, there was an error loading your pets.');
  }
}

async function handleChallenges(chatId: number) {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/challenges/active`);
    const challenges = await response.json();

    if (challenges.length === 0) {
      await sendMessage(chatId, 'No active challenges right now. Check back later!');
      return;
    }

    let message = '🏆 Active Challenges:\n\n';
    challenges.forEach((challenge: any, index: number) => {
      message += `${index + 1}. ${challenge.name}\n`;
      message += `${challenge.description}\n`;
      message += `Goal: ${challenge.goalType} - ${challenge.goalValue}\n`;
      message += `Ends: ${new Date(challenge.endTime).toLocaleDateString()}\n\n`;
    });

    await sendMessage(chatId, message);

  } catch (error) {
    console.error('Error handling challenges:', error);
    await sendMessage(chatId, 'Sorry, there was an error loading challenges.');
  }
}

async function handlePetAction(chatId: number, text: string, userId: string) {
  const parts = text.split('_');
  if (parts.length < 3) return;

  const action = parts[1];
  const petId = parts[2];

  if (action === 'care') {
    // Show care options
    const keyboard = [
      [{ text: '🍎 Feed', callback_data: `/pet_feed_${petId}` }],
      [{ text: '🎾 Play', callback_data: `/pet_play_${petId}` }],
      [{ text: '🧽 Clean', callback_data: `/pet_clean_${petId}` }]
    ];

    await sendInlineKeyboard(chatId, 'What would you like to do?', keyboard);
  } else if (['feed', 'play', 'clean'].includes(action)) {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/pets/${petId}/care`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, userId })
      });

      if (!response.ok) {
        throw new Error('Failed to perform care action');
      }

      const result = await response.json();
      await sendMessage(chatId, result.message);

    } catch (error) {
      console.error('Error performing care action:', error);
      await sendMessage(chatId, 'Sorry, there was an error performing that action.');
    }
  }
}


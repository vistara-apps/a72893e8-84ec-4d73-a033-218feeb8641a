import { NextRequest, NextResponse } from 'next/server'
import { handleTelegramWebhook, telegramApi } from '@/lib/api'
import { createUser, getUserPets, performCareAction, getActiveChallenges, joinChallenge } from '@/lib/store'
import type { TelegramUpdate, TelegramMessage } from '@/types'

export async function POST(request: NextRequest) {
  try {
    const update: TelegramUpdate = await request.json()

    // Handle different types of updates
    if (update.message) {
      await handleMessage(update.message)
    } else if (update.callback_query) {
      await handleCallbackQuery(update.callback_query)
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json({ ok: false, error: 'Internal server error' }, { status: 500 })
  }
}

async function handleMessage(message: TelegramMessage) {
  const chatId = message.chat.id
  const userId = message.from.id.toString()
  const text = message.text || ''

  // Create or get user
  createUser(userId)

  // Handle commands
  if (text.startsWith('/start')) {
    await sendWelcomeMessage(chatId)
  } else if (text.startsWith('/createpet')) {
    await handleCreatePet(chatId, userId)
  } else if (text.startsWith('/care')) {
    await handleCareMenu(chatId, userId)
  } else if (text.startsWith('/challenges')) {
    await handleChallengesMenu(chatId, userId)
  } else if (text.startsWith('/mypets')) {
    await handleMyPets(chatId, userId)
  } else {
    // Default response
    await telegramApi.sendMessage(chatId, "🐾 Welcome to Petamorph! Use /createpet to create your first AI pet!")
  }
}

async function handleCallbackQuery(callbackQuery: any) {
  const chatId = callbackQuery.message.chat.id
  const userId = callbackQuery.from.id.toString()
  const data = callbackQuery.data

  // Handle care actions
  if (data.startsWith('care_')) {
    const [action, petId] = data.replace('care_', '').split('_')
    const result = performCareAction(petId, action as 'feed' | 'play' | 'clean')

    if (result) {
      await telegramApi.sendMessage(chatId, `✅ Successfully ${action}ed your pet! Happiness increased by ${result.effect} points.`)
    } else {
      await telegramApi.sendMessage(chatId, "❌ Failed to perform care action.")
    }
  }

  // Handle challenge joining
  else if (data.startsWith('join_challenge_')) {
    const challengeId = data.replace('join_challenge_', '')
    const userPets = getUserPets(userId)

    if (userPets.length === 0) {
      await telegramApi.sendMessage(chatId, "🐾 You need to create a pet first! Use /createpet")
      return
    }

    // For simplicity, join with the first pet
    const success = joinChallenge(userPets[0].petId, challengeId)
    if (success) {
      await telegramApi.sendMessage(chatId, "🎉 Successfully joined the challenge!")
    } else {
      await telegramApi.sendMessage(chatId, "❌ Failed to join challenge. You might already be participating.")
    }
  }

  // Answer the callback query
  await telegramApi.answerCallbackQuery(callbackQuery.id)
}

async function sendWelcomeMessage(chatId: number) {
  const welcomeText = `
🐾 *Welcome to Petamorph!*

Design, nurture, and compete with AI-powered virtual pets!

*Commands:*
/createpet - Create a new AI-generated pet
/care - Care for your pets
/challenges - View active challenges
/mypets - View your pets

Let's start your pet adventure! ✨
  `

  await telegramApi.sendMessage(chatId, welcomeText)
}

async function handleCreatePet(chatId: number, userId: string) {
  try {
    await telegramApi.sendMessage(chatId, "🎨 Creating your AI pet... This may take a moment!")

    // In a real implementation, this would call the AI APIs
    // For demo purposes, we'll create a simple pet
    const petName = "Mystic Fox"
    const petDescription = "A magical fox with glowing eyes and mystical powers."

    const message = `
🎉 *Your new pet is ready!*

*${petName}*
${petDescription}

_Traits: Magical, Playful, Mysterious_
_Personality: Curious and adventurous, always seeking new adventures._

Use /care to start taking care of your pet! 🐾
    `

    await telegramApi.sendMessage(chatId, message)
  } catch (error) {
    console.error('Failed to create pet:', error)
    await telegramApi.sendMessage(chatId, "❌ Sorry, there was an error creating your pet. Please try again later.")
  }
}

async function handleCareMenu(chatId: number, userId: string) {
  const userPets = getUserPets(userId)

  if (userPets.length === 0) {
    await telegramApi.sendMessage(chatId, "🐾 You don't have any pets yet! Use /createpet to create your first pet.")
    return
  }

  // For simplicity, show care options for the first pet
  const pet = userPets[0]

  const keyboard = {
    inline_keyboard: [
      [
        { text: "🍽️ Feed", callback_data: `care_feed_${pet.petId}` },
        { text: "🎾 Play", callback_data: `care_play_${pet.petId}` },
        { text: "🧼 Clean", callback_data: `care_clean_${pet.petId}` }
      ]
    ]
  }

  await telegramApi.sendMessage(
    chatId,
    `🐾 *Care for ${pet.name}*\n\nHappiness: ${pet.happinessLevel}%\n\nChoose a care action:`,
    { reply_markup: keyboard }
  )
}

async function handleChallengesMenu(chatId: number, userId: string) {
  const challenges = getActiveChallenges()

  if (challenges.length === 0) {
    await telegramApi.sendMessage(chatId, "🏆 No active challenges at the moment. Check back later!")
    return
  }

  const keyboard = {
    inline_keyboard: challenges.map(challenge => [
      { text: `🎯 ${challenge.name}`, callback_data: `join_challenge_${challenge.challengeId}` }
    ])
  }

  const challengesText = challenges.map(challenge =>
    `🎯 *${challenge.name}*\n${challenge.description}\nGoal: ${challenge.goalValue} ${challenge.goalType}\n\n`
  ).join('')

  await telegramApi.sendMessage(
    chatId,
    `🏆 *Active Challenges*\n\n${challengesText}Click to join:`,
    { reply_markup: keyboard }
  )
}

async function handleMyPets(chatId: number, userId: string) {
  const userPets = getUserPets(userId)

  if (userPets.length === 0) {
    await telegramApi.sendMessage(chatId, "🐾 You don't have any pets yet! Use /createpet to create your first pet.")
    return
  }

  const petsText = userPets.map(pet =>
    `🐾 *${pet.name}*\n${pet.description}\nHappiness: ${pet.happinessLevel}%\nTraits: ${pet.traits.join(', ')}\n\n`
  ).join('')

  await telegramApi.sendMessage(chatId, `🐾 *Your Pets*\n\n${petsText}`)
}


import type { User, Pet, Challenge, InventoryItem, CareAction } from '@/types'
import { generateId } from './utils'

// In-memory storage (in production, this would be a database)
let users: User[] = []
let pets: Pet[] = []
let challenges: Challenge[] = []
let inventoryItems: InventoryItem[] = []
let careActions: CareAction[] = []

// User functions
export const createUser = (telegramId: string): User => {
  const existingUser = users.find(u => u.userId === telegramId)
  if (existingUser) return existingUser

  const user: User = {
    userId: telegramId,
    petIds: [],
    creationDate: new Date(),
  }
  users.push(user)
  return user
}

export const getUser = (telegramId: string): User | undefined => {
  return users.find(u => u.userId === telegramId)
}

export const updateUser = (user: User): void => {
  const index = users.findIndex(u => u.userId === user.userId)
  if (index !== -1) {
    users[index] = user
  }
}

// Pet functions
export const createPet = (petData: Omit<Pet, 'petId' | 'creationDate'>): Pet => {
  const pet: Pet = {
    ...petData,
    petId: generateId(),
    creationDate: new Date(),
  }
  pets.push(pet)

  // Add pet to user's pet list
  const user = getUser(pet.ownerUserId)
  if (user) {
    user.petIds.push(pet.petId)
    updateUser(user)
  }

  return pet
}

export const getPet = (petId: string): Pet | undefined => {
  return pets.find(p => p.petId === petId)
}

export const getUserPets = (userId: string): Pet[] => {
  const user = getUser(userId)
  if (!user) return []

  return user.petIds.map(petId => getPet(petId)).filter(Boolean) as Pet[]
}

export const updatePet = (pet: Pet): void => {
  const index = pets.findIndex(p => p.petId === pet.petId)
  if (index !== -1) {
    pets[index] = pet
  }
}

export const performCareAction = (petId: string, actionType: CareAction['type']): CareAction | null => {
  const pet = getPet(petId)
  if (!pet) return null

  const action: CareAction = {
    type: actionType,
    timestamp: new Date(),
    effect: actionType === 'feed' ? 15 : actionType === 'play' ? 20 : 10,
  }

  careActions.push(action)

  // Update pet's happiness and last fed time
  pet.happinessLevel = Math.min(100, pet.happinessLevel + action.effect)
  if (actionType === 'feed') {
    pet.lastFed = new Date()
  }

  updatePet(pet)
  return action
}

// Challenge functions
export const createChallenge = (challengeData: Omit<Challenge, 'challengeId'>): Challenge => {
  const challenge: Challenge = {
    ...challengeData,
    challengeId: generateId(),
  }
  challenges.push(challenge)
  return challenge
}

export const getChallenge = (challengeId: string): Challenge | undefined => {
  return challenges.find(c => c.challengeId === challengeId)
}

export const getActiveChallenges = (): Challenge[] => {
  const now = new Date()
  return challenges.filter(c => c.startTime <= now && c.endTime > now)
}

export const getCompletedChallenges = (): Challenge[] => {
  const now = new Date()
  return challenges.filter(c => c.endTime <= now)
}

export const joinChallenge = (petId: string, challengeId: string): boolean => {
  const challenge = getChallenge(challengeId)
  const pet = getPet(petId)

  if (!challenge || !pet || challenge.participants.includes(petId)) {
    return false
  }

  challenge.participants.push(petId)
  return true
}

export const updateChallengeProgress = (petId: string, challengeId: string, score: number): void => {
  const challenge = getChallenge(challengeId)
  if (!challenge) return

  const existingEntry = challenge.leaderboard.find(entry => entry.petId === petId)
  if (existingEntry) {
    existingEntry.score = Math.max(existingEntry.score, score)
  } else {
    challenge.leaderboard.push({ petId, score, rank: 0 })
  }

  // Update ranks
  challenge.leaderboard.sort((a, b) => b.score - a.score)
  challenge.leaderboard.forEach((entry, index) => {
    entry.rank = index + 1
  })
}

// Inventory functions
export const getInventoryItems = (): InventoryItem[] => {
  return inventoryItems
}

export const addInventoryItem = (item: Omit<InventoryItem, 'itemId'>): InventoryItem => {
  const inventoryItem: InventoryItem = {
    ...item,
    itemId: generateId(),
  }
  inventoryItems.push(inventoryItem)
  return inventoryItem
}

// Initialize with some sample data
export const initializeSampleData = () => {
  // Sample inventory items
  if (inventoryItems.length === 0) {
    addInventoryItem({
      itemName: 'Crown Accessory',
      itemType: 'accessory',
      imageUrl: '/crown.png',
      description: 'A royal crown for your majestic pet',
    })

    addInventoryItem({
      itemName: 'Space Background',
      itemType: 'background',
      imageUrl: '/space-bg.png',
      description: 'A cosmic background for your adventurous pet',
    })

    addInventoryItem({
      itemName: 'Rainbow Fur Dye',
      itemType: 'cosmetic',
      imageUrl: '/rainbow-dye.png',
      description: 'Make your pet colorful and vibrant',
    })
  }

  // Sample challenge
  if (challenges.length === 0) {
    const now = new Date()
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000)

    createChallenge({
      name: 'Feeding Frenzy',
      description: 'Keep your pet well-fed for 24 hours!',
      startTime: now,
      endTime: tomorrow,
      goalType: 'feeding',
      goalValue: 5, // 5 feedings
      participants: [],
      leaderboard: [],
    })
  }
}


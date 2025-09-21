'use client'

import React, { useState, useEffect } from 'react'
import { AppShell } from '@/components/app-shell'
import { PetProfile } from '@/components/pet-profile'
import { ChallengeCard } from '@/components/challenge-card'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Plus, Trophy, ShoppingBag } from 'lucide-react'
import {
  createUser,
  getUser,
  getUserPets,
  createPet,
  performCareAction,
  getActiveChallenges,
  getCompletedChallenges,
  joinChallenge,
  initializeSampleData
} from '@/lib/store'
import { stabilityApi, openaiApi } from '@/lib/api'
import type { Pet, Challenge } from '@/types'

export default function HomePage() {
  const [userId, setUserId] = useState<string>('demo-user')
  const [pets, setPets] = useState<Pet[]>([])
  const [activeChallenges, setActiveChallenges] = useState<Challenge[]>([])
  const [completedChallenges, setCompletedChallenges] = useState<Challenge[]>([])
  const [isGeneratingPet, setIsGeneratingPet] = useState(false)
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null)

  useEffect(() => {
    // Initialize sample data
    initializeSampleData()

    // Create or get user
    const user = createUser(userId)
    const userPets = getUserPets(userId)
    setPets(userPets)

    // Get challenges
    setActiveChallenges(getActiveChallenges())
    setCompletedChallenges(getCompletedChallenges())
  }, [userId])

  const handleCreatePet = async () => {
    setIsGeneratingPet(true)
    try {
      // Generate pet image
      const imagePrompt = "A cute and unique fantasy creature, digital art, vibrant colors, detailed fur or scales, expressive eyes, magical atmosphere"
      const imageUrl = await stabilityApi.generateImage(imagePrompt)

      // Generate pet details
      const detailsPrompt = `Create a unique virtual pet with a creative name, brief backstory, 3-5 special traits, and a distinct personality. Make it engaging and fun for a Telegram bot game.`
      const petDetails = await openaiApi.generatePetDetails(detailsPrompt)

      // Create pet in store
      const newPet = createPet({
        ownerUserId: userId,
        name: petDetails.name,
        description: petDetails.description,
        imageUrl,
        traits: petDetails.traits,
        personality: petDetails.personality,
        lastFed: new Date(),
        happinessLevel: 100,
      })

      setPets(prev => [...prev, newPet])
    } catch (error) {
      console.error('Failed to create pet:', error)
      // Fallback: create a pet with sample data
      const fallbackPet = createPet({
        ownerUserId: userId,
        name: 'Mystic Fox',
        description: 'A magical fox with glowing eyes and mystical powers.',
        imageUrl: '/placeholder-pet.png',
        traits: ['Magical', 'Playful', 'Mysterious'],
        personality: 'Curious and adventurous, always seeking new adventures.',
        lastFed: new Date(),
        happinessLevel: 100,
      })
      setPets(prev => [...prev, fallbackPet])
    } finally {
      setIsGeneratingPet(false)
    }
  }

  const handleCareAction = (petId: string, action: 'feed' | 'play' | 'clean') => {
    const result = performCareAction(petId, action)
    if (result) {
      // Update local state
      setPets(prev => prev.map(pet =>
        pet.petId === petId
          ? { ...pet, happinessLevel: pet.happinessLevel + result.effect, lastFed: action === 'feed' ? new Date() : pet.lastFed }
          : pet
      ))

      // Update challenge progress if applicable
      activeChallenges.forEach(challenge => {
        if (challenge.participants.includes(petId)) {
          // Simple scoring: each care action gives points
          const score = action === 'feed' ? 10 : action === 'play' ? 15 : 5
          // In a real app, this would update the challenge leaderboard
        }
      })
    }
  }

  const handleJoinChallenge = (challengeId: string) => {
    if (selectedPet) {
      joinChallenge(selectedPet.petId, challengeId)
      // Refresh challenges
      setActiveChallenges(getActiveChallenges())
    }
  }

  return (
    <AppShell
      title="🐾 Petamorph"
      subtitle="Design, Nurture, and Compete with AI-Powered Virtual Pets"
    >
      <div className="space-y-8">
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <Button
                onClick={handleCreatePet}
                disabled={isGeneratingPet}
                className="flex-1"
              >
                {isGeneratingPet ? 'Creating...' : '✨ Create New Pet'}
              </Button>
              <Button variant="outline" className="flex-1">
                <ShoppingBag className="w-4 h-4 mr-2" />
                Shop Items
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* User's Pets */}
        {pets.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Your Pets</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {pets.map(pet => (
                <div key={pet.petId} className="space-y-4">
                  <PetProfile
                    pet={pet}
                    onCareAction={(action) => handleCareAction(pet.petId, action)}
                  />
                  <Button
                    onClick={() => setSelectedPet(pet)}
                    variant={selectedPet?.petId === pet.petId ? 'default' : 'outline'}
                    className="w-full"
                  >
                    {selectedPet?.petId === pet.petId ? 'Selected' : 'Select for Challenges'}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Active Challenges */}
        {activeChallenges.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Trophy className="w-6 h-6" />
              Active Challenges
            </h2>
            <div className="grid gap-4">
              {activeChallenges.map(challenge => (
                <ChallengeCard
                  key={challenge.challengeId}
                  challenge={challenge}
                  userPetIds={selectedPet ? [selectedPet.petId] : []}
                  onJoinChallenge={handleJoinChallenge}
                  variant="active"
                />
              ))}
            </div>
          </div>
        )}

        {/* Completed Challenges */}
        {completedChallenges.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Completed Challenges</h2>
            <div className="grid gap-4">
              {completedChallenges.slice(0, 3).map(challenge => (
                <ChallengeCard
                  key={challenge.challengeId}
                  challenge={challenge}
                  variant="completed"
                />
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {pets.length === 0 && !isGeneratingPet && (
          <Card className="text-center py-12">
            <CardContent>
              <div className="space-y-4">
                <div className="text-6xl">🐾</div>
                <h3 className="text-xl font-semibold">Welcome to Petamorph!</h3>
                <p className="text-muted-foreground">
                  Create your first AI-powered virtual pet and start your adventure.
                </p>
                <Button onClick={handleCreatePet} size="lg">
                  Create Your First Pet
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppShell>
  )
}


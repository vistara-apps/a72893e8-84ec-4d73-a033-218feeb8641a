'use client';

import { useState, useEffect } from 'react';
import { PetProfile } from '@/components/PetProfile';
import { ChallengeCard } from '@/components/ChallengeCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Pet, Challenge } from '@/lib/types';

export default function Dashboard() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // In a real app, get user ID from auth
      const userId = 'demo_user';

      const [petsRes, challengesRes] = await Promise.all([
        fetch(`/api/users/${userId}/pets`),
        fetch('/api/challenges/active')
      ]);

      const petsData = await petsRes.json();
      const challengesData = await challengesRes.json();

      setPets(petsData);
      setChallenges(challengesData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePet = async () => {
    try {
      const userId = 'demo_user';
      const response = await fetch('/api/pets/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId })
      });

      if (response.ok) {
        await fetchData(); // Refresh data
      }
    } catch (error) {
      console.error('Error creating pet:', error);
    }
  };

  const handlePetCare = async (petId: string, action: 'feed' | 'play' | 'clean') => {
    try {
      const userId = 'demo_user';
      const response = await fetch(`/api/pets/${petId}/care`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, userId })
      });

      if (response.ok) {
        await fetchData(); // Refresh data
      }
    } catch (error) {
      console.error('Error performing care action:', error);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Petamorph Dashboard</h1>
        <p className="text-neutral">Manage your AI-powered virtual pets</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Pets Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold">Your Pets</h2>
            <Button onClick={handleCreatePet}>
              🐾 Create New Pet
            </Button>
          </div>

          {pets.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-neutral mb-4">You don't have any pets yet!</p>
                <Button onClick={handleCreatePet}>
                  Create Your First Pet
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {pets.map((pet) => (
                <PetProfile
                  key={pet.petId}
                  pet={pet}
                  onCare={(action) => handlePetCare(pet.petId, action)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Challenges Section */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Active Challenges</h2>

          {challenges.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-neutral">No active challenges right now.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {challenges.map((challenge) => (
                <ChallengeCard
                  key={challenge.challengeId}
                  challenge={challenge}
                  onJoin={() => {
                    // In a real app, join the challenge
                    console.log('Joining challenge:', challenge.challengeId);
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


'use client';

import { useState, useEffect } from 'react';
import { PetProfile } from '@/components/PetProfile';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Pet } from '@/lib/types';

export default function PetsPage() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPets();
  }, []);

  const fetchPets = async () => {
    try {
      const userId = 'demo_user';
      const response = await fetch(`/api/users/${userId}/pets`);
      const petsData = await response.json();
      setPets(petsData);
    } catch (error) {
      console.error('Error fetching pets:', error);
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
        await fetchPets(); // Refresh data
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
        await fetchPets(); // Refresh data
      }
    } catch (error) {
      console.error('Error performing care action:', error);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading your pets...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Your Pets</h1>
        <p className="text-neutral">Manage and care for your AI-generated virtual pets</p>
      </div>

      <div className="mb-6">
        <Button onClick={handleCreatePet} size="lg">
          🐾 Create New Pet
        </Button>
      </div>

      {pets.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="text-6xl mb-4">🐾</div>
            <h3 className="text-xl font-semibold mb-2">No pets yet!</h3>
            <p className="text-neutral mb-6">
              Create your first AI-powered virtual pet to get started.
            </p>
            <Button onClick={handleCreatePet} size="lg">
              Create Your First Pet
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
  );
}


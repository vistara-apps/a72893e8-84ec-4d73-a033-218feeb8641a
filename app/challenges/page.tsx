'use client';

import { useState, useEffect } from 'react';
import { ChallengeCard } from '@/components/ChallengeCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Challenge } from '@/lib/types';

export default function ChallengesPage() {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchChallenges();
  }, []);

  const fetchChallenges = async () => {
    try {
      const response = await fetch('/api/challenges/active');
      const challengesData = await response.json();
      setChallenges(challengesData);
    } catch (error) {
      console.error('Error fetching challenges:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinChallenge = async (challengeId: string) => {
    // In a real app, this would join the challenge
    console.log('Joining challenge:', challengeId);
    // You could show a success message or update the UI
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading challenges...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Community Challenges</h1>
        <p className="text-neutral">
          Participate in community-wide challenges and compete with other pet owners
        </p>
      </div>

      {challenges.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="text-6xl mb-4">🏆</div>
            <h3 className="text-xl font-semibold mb-2">No active challenges</h3>
            <p className="text-neutral">
              Check back later for new community challenges!
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {challenges.map((challenge) => (
            <ChallengeCard
              key={challenge.challengeId}
              challenge={challenge}
              onJoin={() => handleJoinChallenge(challenge.challengeId)}
            />
          ))}
        </div>
      )}

      <div className="mt-12">
        <Card>
          <CardHeader>
            <CardTitle>How Challenges Work</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">🎯 Goal Types</h4>
              <ul className="text-sm text-neutral space-y-1">
                <li><strong>Happiness:</strong> Maintain high happiness levels for your pets</li>
                <li><strong>Care Streak:</strong> Perform regular care actions</li>
                <li><strong>Social:</strong> Interact with other players and pets</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-2">🏆 Rewards</h4>
              <p className="text-sm text-neutral">
                Top performers earn special badges, cosmetic items, and exclusive features.
                Community challenges help build engagement and friendly competition!
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


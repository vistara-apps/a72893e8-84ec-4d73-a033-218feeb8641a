import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Pet } from '@/lib/types';

interface PetProfileProps {
  pet: Pet;
  compact?: boolean;
  onCare?: (action: 'feed' | 'play' | 'clean') => void;
}

export function PetProfile({ pet, compact = false, onCare }: PetProfileProps) {
  const getHappinessColor = (level: number) => {
    if (level >= 80) return 'text-green-500';
    if (level >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getHappinessEmoji = (level: number) => {
    if (level >= 80) return '😊';
    if (level >= 60) return '😐';
    return '😢';
  };

  if (compact) {
    return (
      <Card className="w-full">
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <img
              src={pet.imageUrl}
              alt={pet.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div className="flex-1">
              <h3 className="font-semibold">{pet.name}</h3>
              <p className={`text-sm ${getHappinessColor(pet.happinessLevel)}`}>
                {getHappinessEmoji(pet.happinessLevel)} Happiness: {pet.happinessLevel}/100
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="text-center">{pet.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-center">
          <img
            src={pet.imageUrl}
            alt={pet.name}
            className="w-48 h-48 rounded-lg object-cover"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="font-medium">Happiness</span>
            <span className={`font-bold ${getHappinessColor(pet.happinessLevel)}`}>
              {getHappinessEmoji(pet.happinessLevel)} {pet.happinessLevel}/100
            </span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${pet.happinessLevel}%` }}
            />
          </div>
        </div>

        <div>
          <h4 className="font-medium mb-2">Personality</h4>
          <p className="text-sm text-neutral">{pet.personality}</p>
        </div>

        <div>
          <h4 className="font-medium mb-2">Traits</h4>
          <div className="flex flex-wrap gap-2">
            {pet.traits.map((trait, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-accent text-accent-foreground rounded-full text-xs"
              >
                {trait}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-medium mb-2">Description</h4>
          <p className="text-sm text-neutral">{pet.description}</p>
        </div>

        {pet.lastFed && (
          <div className="text-xs text-neutral">
            Last fed: {new Date(pet.lastFed).toLocaleString()}
          </div>
        )}

        {onCare && (
          <div className="flex space-x-2 pt-4">
            <Button
              onClick={() => onCare('feed')}
              className="flex-1"
              variant="outline"
            >
              🍎 Feed
            </Button>
            <Button
              onClick={() => onCare('play')}
              className="flex-1"
              variant="outline"
            >
              🎾 Play
            </Button>
            <Button
              onClick={() => onCare('clean')}
              className="flex-1"
              variant="outline"
            >
              🧽 Clean
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}


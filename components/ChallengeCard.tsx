import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Challenge } from '@/lib/types';

interface ChallengeCardProps {
  challenge: Challenge;
  variant?: 'active' | 'completed';
  onJoin?: () => void;
}

export function ChallengeCard({ challenge, variant = 'active', onJoin }: ChallengeCardProps) {
  const isActive = variant === 'active';
  const timeLeft = new Date(challenge.endTime).getTime() - Date.now();
  const daysLeft = Math.ceil(timeLeft / (1000 * 60 * 60 * 24));

  const getGoalDescription = () => {
    switch (challenge.goalType) {
      case 'happiness':
        return `Maintain ${challenge.goalValue}% happiness`;
      case 'care_streak':
        return `Perform ${challenge.goalValue} care actions`;
      case 'social_interactions':
        return `${challenge.goalValue} social interactions`;
      default:
        return challenge.goalType;
    }
  };

  return (
    <Card className={`w-full ${isActive ? 'border-primary' : 'border-green-500'}`}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{challenge.name}</span>
          {isActive ? (
            <span className="text-sm bg-primary text-primary-foreground px-2 py-1 rounded">
              Active
            </span>
          ) : (
            <span className="text-sm bg-green-500 text-white px-2 py-1 rounded">
              Completed
            </span>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-neutral">{challenge.description}</p>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Goal:</span>
            <span className="font-medium">{getGoalDescription()}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span>Participants:</span>
            <span className="font-medium">{challenge.participants.length}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span>Time Left:</span>
            <span className={`font-medium ${daysLeft <= 1 ? 'text-red-500' : 'text-neutral'}`}>
              {daysLeft > 0 ? `${daysLeft} days` : 'Ended'}
            </span>
          </div>
        </div>

        {challenge.leaderboard.length > 0 && (
          <div>
            <h4 className="font-medium mb-2">Leaderboard</h4>
            <div className="space-y-1">
              {challenge.leaderboard.slice(0, 3).map((entry, index) => (
                <div key={entry.petId} className="flex justify-between text-sm">
                  <span>#{index + 1}</span>
                  <span>Score: {entry.score}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {isActive && onJoin && (
          <Button onClick={onJoin} className="w-full">
            Join Challenge
          </Button>
        )}
      </CardContent>
    </Card>
  );
}


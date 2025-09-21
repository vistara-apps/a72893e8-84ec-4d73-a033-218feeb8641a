import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Trophy, Users, Target, Clock } from 'lucide-react'
import type { Challenge } from '@/types'
import { formatDate, calculateTimeSince } from '@/lib/utils'

interface ChallengeCardProps {
  challenge: Challenge
  userPetIds?: string[]
  onJoinChallenge?: (challengeId: string) => void
  variant?: 'active' | 'completed'
}

export function ChallengeCard({
  challenge,
  userPetIds = [],
  onJoinChallenge,
  variant = 'active'
}: ChallengeCardProps) {
  const isActive = variant === 'active'
  const isJoined = userPetIds.some(petId => challenge.participants.includes(petId))
  const userRankings = challenge.leaderboard.filter(entry => userPetIds.includes(entry.petId))

  return (
    <Card className={isActive ? 'challenge-card-active' : 'challenge-card-completed'}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <span>{challenge.name}</span>
          </div>
          <Badge variant={isActive ? 'default' : 'secondary'}>
            {isActive ? 'Active' : 'Completed'}
          </Badge>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-muted-foreground">{challenge.description}</p>

        {/* Challenge Details */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4" />
            <span>Goal: {challenge.goalValue} {challenge.goalType}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span>{challenge.participants.length} participants</span>
          </div>
        </div>

        {/* Time Info */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          {isActive ? (
            <span>Ends {formatDate(challenge.endTime)}</span>
          ) : (
            <span>Ended {calculateTimeSince(challenge.endTime)}</span>
          )}
        </div>

        {/* User's Rankings */}
        {userRankings.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-semibold text-sm">Your Rankings</h4>
            {userRankings.map((entry, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <span>Rank #{entry.rank}</span>
                <span>{entry.score} points</span>
              </div>
            ))}
          </div>
        )}

        {/* Leaderboard Preview */}
        {challenge.leaderboard.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-semibold text-sm">Top Participants</h4>
            {challenge.leaderboard.slice(0, 3).map((entry, index) => (
              <div key={entry.petId} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span className="font-bold">#{entry.rank}</span>
                  <span>Pet {entry.petId.slice(-4)}</span>
                </div>
                <span>{entry.score} points</span>
              </div>
            ))}
          </div>
        )}

        {/* Join Button */}
        {isActive && onJoinChallenge && !isJoined && (
          <Button
            onClick={() => onJoinChallenge(challenge.challengeId)}
            className="w-full"
            variant="default"
          >
            Join Challenge
          </Button>
        )}

        {isJoined && (
          <Badge variant="secondary" className="w-full justify-center">
            ✅ Joined
          </Badge>
        )}
      </CardContent>
    </Card>
  )
}


import React from 'react'
import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { Heart, Clock, Star } from 'lucide-react'
import type { Pet } from '@/types'
import { getHappinessColor, getHappinessEmoji, calculateTimeSince } from '@/lib/utils'

interface PetProfileProps {
  pet: Pet
  variant?: 'compact' | 'detailed'
  onCareAction?: (action: 'feed' | 'play' | 'clean') => void
  showActions?: boolean
}

export function PetProfile({ pet, variant = 'detailed', onCareAction, showActions = true }: PetProfileProps) {
  if (variant === 'compact') {
    return (
      <Card className="pet-profile-compact">
        <div className="relative w-16 h-16 rounded-lg overflow-hidden">
          <Image
            src={pet.imageUrl}
            alt={pet.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-lg">{pet.name}</h3>
          <p className="text-sm text-muted-foreground">{pet.description}</p>
          <div className="flex items-center gap-2 mt-2">
            <Heart className={`w-4 h-4 ${getHappinessColor(pet.happinessLevel)}`} />
            <span className={`text-sm ${getHappinessColor(pet.happinessLevel)}`}>
              {pet.happinessLevel}%
            </span>
            <span className="text-sm">{getHappinessEmoji(pet.happinessLevel)}</span>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="pet-profile-detailed">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <div className="relative w-20 h-20 rounded-lg overflow-hidden">
            <Image
              src={pet.imageUrl}
              alt={pet.name}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold">{pet.name}</h2>
            <p className="text-muted-foreground">{pet.description}</p>
          </div>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Happiness Level */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className={`w-5 h-5 ${getHappinessColor(pet.happinessLevel)}`} />
              <span className="font-medium">Happiness Level</span>
            </div>
            <span className={`font-bold ${getHappinessColor(pet.happinessLevel)}`}>
              {pet.happinessLevel}% {getHappinessEmoji(pet.happinessLevel)}
            </span>
          </div>
          <Progress value={pet.happinessLevel} className="h-3" />
        </div>

        {/* Personality & Traits */}
        <div className="space-y-3">
          <div>
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <Star className="w-4 h-4" />
              Personality
            </h4>
            <p className="text-sm text-muted-foreground">{pet.personality}</p>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Traits</h4>
            <div className="flex flex-wrap gap-2">
              {pet.traits.map((trait, index) => (
                <Badge key={index} variant="secondary">
                  {trait}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Last Fed */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>Last fed {calculateTimeSince(pet.lastFed)}</span>
        </div>

        {/* Care Actions */}
        {showActions && onCareAction && (
          <div className="flex gap-3 pt-4">
            <Button
              onClick={() => onCareAction('feed')}
              className="flex-1"
              variant="default"
            >
              🍽️ Feed
            </Button>
            <Button
              onClick={() => onCareAction('play')}
              className="flex-1"
              variant="secondary"
            >
              🎾 Play
            </Button>
            <Button
              onClick={() => onCareAction('clean')}
              className="flex-1"
              variant="outline"
            >
              🧼 Clean
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}


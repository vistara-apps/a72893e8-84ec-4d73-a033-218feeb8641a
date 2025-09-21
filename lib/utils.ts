import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

export function calculateTimeSince(date: Date): string {
  const now = new Date()
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

  if (diffInSeconds < 60) return `${diffInSeconds}s ago`
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`
  return `${Math.floor(diffInSeconds / 86400)}d ago`
}

export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36)
}

export function getHappinessColor(happiness: number): string {
  if (happiness >= 80) return 'text-green-400'
  if (happiness >= 60) return 'text-yellow-400'
  if (happiness >= 40) return 'text-orange-400'
  return 'text-red-400'
}

export function getHappinessEmoji(happiness: number): string {
  if (happiness >= 80) return '😊'
  if (happiness >= 60) return '🙂'
  if (happiness >= 40) return '😐'
  return '😢'
}


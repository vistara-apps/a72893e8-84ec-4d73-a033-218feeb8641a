import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-primary mb-4">Petamorph</h1>
        <p className="text-xl text-neutral mb-8">
          Design, Nurture, and Compete with AI-Powered Virtual Pets on Telegram
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-2">AI Pet Generation</h3>
            <p className="text-sm text-neutral">
              Instantly generate unique virtual pets with AI-powered images and personalities.
            </p>
          </Card>
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-2">Daily Care</h3>
            <p className="text-sm text-neutral">
              Feed, play, and care for your pets daily to keep them happy and healthy.
            </p>
          </Card>
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-2">Community Challenges</h3>
            <p className="text-sm text-neutral">
              Participate in community-wide challenges and compete on leaderboards.
            </p>
          </Card>
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-2">Social Features</h3>
            <p className="text-sm text-neutral">
              Showcase your pets, trade, and interact with other pet owners.
            </p>
          </Card>
        </div>
        <div className="space-x-4">
          <Link href="/dashboard">
            <Button size="lg">Get Started</Button>
          </Link>
          <Button variant="outline" size="lg">
            Connect Telegram Bot
          </Button>
        </div>
      </div>
    </div>
  )
}


import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Home', icon: '🏠' },
    { href: '/dashboard', label: 'Dashboard', icon: '📊' },
    { href: '/pets', label: 'My Pets', icon: '🐾' },
    { href: '/challenges', label: 'Challenges', icon: '🏆' },
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-border bg-surface">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-primary">
              Petamorph
            </Link>
            <nav className="hidden md:flex space-x-6">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "text-neutral hover:text-text transition-colors",
                    pathname === item.href && "text-primary font-medium"
                  )}
                >
                  {item.icon} {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <nav className="md:hidden border-b border-border bg-surface">
        <div className="container mx-auto px-4 py-2">
          <div className="flex justify-around">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center p-2 text-xs text-neutral hover:text-text transition-colors",
                  pathname === item.href && "text-primary"
                )}
              >
                <span className="text-lg">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-surface mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-neutral text-sm">
            <p>© 2024 Petamorph. Design, Nurture, and Compete with AI-Powered Virtual Pets.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}


'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ConnectWalletButton } from './ConnectWalletButton'

const navigation = [
  { name: 'Swap', href: '/' },
  { name: 'Pools', href: '/pools' },
  { name: 'Positions', href: '/positions' },
  { name: 'Release', href: '/release' },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border shadow-sm bg-background/80 backdrop-blur-sm">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 justify-between items-center">
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-2">
                <span className="text-xl font-bold text-foreground">MetaNodeSwap</span>
              </Link>
            </div>

            <div className="hidden md:flex md:space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-muted-foreground hover:text-foreground px-3 py-2 text-sm font-medium transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              <div className="hidden md:block">
                <ConnectWalletButton />
              </div>

              <button
                type="button"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6 text-muted-foreground" />
                ) : (
                  <Menu className="w-6 h-6 text-muted-foreground" />
                )}
              </button>
            </div>
          </div>

          <div className={cn('md:hidden', mobileMenuOpen ? 'block' : 'hidden')}>
            <div className="px-2 pt-2 pb-3 space-y-1 border-t border-border">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-muted-foreground hover:text-foreground block px-3 py-2 text-base font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="mt-4 px-3">
                <ConnectWalletButton />
              </div>
            </div>
          </div>
        </nav>
      </header>
      <div className="h-16" />
    </>
  )
}

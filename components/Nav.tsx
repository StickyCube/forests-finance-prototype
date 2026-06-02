'use client'
import Link from 'next/link'
import { useState } from 'react'

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [contextOpen, setContextOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-[#1a3a2a] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="font-bold text-lg tracking-tight">
            Forests &amp; Finance
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {/* Context dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setContextOpen(true)}
                onMouseLeave={() => setContextOpen(false)}
                className="flex items-center gap-1 hover:text-[#EAF3DE] transition-colors"
              >
                Context
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {contextOpen && (
                <div
                  onMouseEnter={() => setContextOpen(true)}
                  onMouseLeave={() => setContextOpen(false)}
                  className="absolute top-full left-0 mt-1 bg-white text-[#1a3a2a] rounded shadow-lg py-2 min-w-[180px]"
                >
                  <Link href="/context/soft-commodities" className="block px-4 py-2 hover:bg-[#EAF3DE] text-sm">
                    Soft Commodities
                  </Link>
                </div>
              )}
            </div>
            <Link href="/blogs" className="hover:text-[#EAF3DE] transition-colors">Blogs</Link>
            <Link href="/downloads" className="hover:text-[#EAF3DE] transition-colors">Downloads</Link>
            <Link href="/about" className="hover:text-[#EAF3DE] transition-colors">About</Link>
            <Link href="/contact" className="hover:text-[#EAF3DE] transition-colors">Contact</Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-3 text-sm font-medium border-t border-white/20 pt-4">
            <Link href="/context/soft-commodities" onClick={() => setMenuOpen(false)}>Soft Commodities</Link>
            <Link href="/blogs" onClick={() => setMenuOpen(false)}>Blogs</Link>
            <Link href="/downloads" onClick={() => setMenuOpen(false)}>Downloads</Link>
            <Link href="/about" onClick={() => setMenuOpen(false)}>About</Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
          </div>
        )}
      </div>
    </nav>
  )
}

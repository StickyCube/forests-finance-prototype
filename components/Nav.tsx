'use client'
import Link from 'next/link'
import { useState } from 'react'
import { usePathname } from 'next/navigation'

type DropdownItem = { label: string; href: string }
type NavItem =
  | { type: 'link'; label: string; href: string }
  | { type: 'dropdown'; label: string; items: DropdownItem[] }

const navItems: NavItem[] = [
  { type: 'link', label: 'About', href: '/about' },
  {
    type: 'dropdown', label: 'Data', items: [
      { label: 'Agriculture & Forestry', href: '/data' },
      { label: 'Metal & Mineral Mining', href: '/data' },
      { label: 'Download Open Data', href: '/downloads' },
    ],
  },
  {
    type: 'dropdown', label: 'Insights', items: [
      { label: 'All Insights', href: '/blogs' },
      { label: 'News', href: '/blogs?type=News' },
      { label: 'Publications', href: '/blogs?type=Publications' },
      { label: 'Impact Cases', href: '/blogs?type=Impact+Cases' },
    ],
  },
  { type: 'link', label: 'Campaigns', href: '/campaigns' },
  { type: 'link', label: 'Contact Us', href: '/contact' },
]

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 z-50 bg-[#111111] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="font-bold text-lg tracking-tight">
            Forests &amp; Finance
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {navItems.map((item) => {
              if (item.type === 'link') {
                const active = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`hover:text-white/70 transition-colors ${active ? 'underline underline-offset-4' : ''}`}
                  >
                    {item.label}
                  </Link>
                )
              }

              // dropdown
              const isActive = item.items.some(i => pathname.startsWith(i.href.split('?')[0]))
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button className={`flex items-center gap-1 hover:text-white/70 transition-colors ${isActive ? 'underline underline-offset-4' : ''}`}>
                    {item.label}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {openDropdown === item.label && (
                    <div className="absolute top-full left-0 mt-1 bg-white text-[#111111] rounded shadow-lg py-2 min-w-[200px]">
                      {item.items.map(sub => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="block px-4 py-2 hover:bg-gray-100 text-sm"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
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
            <Link href="/about" onClick={() => setMenuOpen(false)}>About</Link>
            <Link href="/data" onClick={() => setMenuOpen(false)}>Agriculture &amp; Forestry</Link>
            <Link href="/data" onClick={() => setMenuOpen(false)}>Metal &amp; Mineral Mining</Link>
            <Link href="/downloads" onClick={() => setMenuOpen(false)}>Download Open Data</Link>
            <Link href="/blogs" onClick={() => setMenuOpen(false)}>All Insights</Link>
            <Link href="/blogs?type=News" onClick={() => setMenuOpen(false)}>News</Link>
            <Link href="/blogs?type=Publications" onClick={() => setMenuOpen(false)}>Publications</Link>
            <Link href="/blogs?type=Impact+Cases" onClick={() => setMenuOpen(false)}>Impact Cases</Link>
            <Link href="/campaigns" onClick={() => setMenuOpen(false)}>Campaigns</Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)}>Contact Us</Link>
          </div>
        )}
      </div>
    </nav>
  )
}

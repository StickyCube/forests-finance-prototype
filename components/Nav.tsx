'use client'
import Link from 'next/link'
import { useState } from 'react'
import { usePathname } from 'next/navigation'

type DropdownItem = { label: string; href: string }
type NavItem =
  | { type: 'link'; label: string; href: string }
  | { type: 'dropdown'; label: string; items: DropdownItem[] }
  | { type: 'grouped-dropdown'; label: string; groups: { label: string; items: DropdownItem[] }[] }

const navItems: NavItem[] = [
  { type: 'link', label: 'About', href: '/about' },
  {
    type: 'grouped-dropdown',
    label: 'Data',
    groups: [
      {
        label: 'Explore the Data',
        items: [
          { label: 'Agriculture & Forestry', href: '/data' },
          { label: 'Mining', href: '/data' },
        ],
      },
      {
        label: 'Downloads',
        items: [
          { label: 'Mining Finance Data', href: '/downloads?category=dataset&topic=mining' },
          { label: 'Agriculture & Forestry Finance Data', href: '/downloads?category=dataset&topic=agriculture' },
          { label: 'Mining Policy Assessment', href: '/downloads?category=dataset&topic=mining-policy' },
          { label: 'Agriculture & Forestry Policy Assessment', href: '/downloads?category=dataset&topic=agriculture-policy' },
          { label: 'Finance Data Methodology — Mining', href: '/downloads?category=methodology&topic=mining' },
          { label: 'Finance Data Methodology — Agriculture & Forestry', href: '/downloads?category=methodology&topic=agriculture' },
          { label: 'Policy Assessment Methodology — Agriculture & Forestry', href: '/downloads?category=methodology&topic=agriculture-policy' },
          { label: 'Policy Assessment Methodology — Mining', href: '/downloads?category=methodology&topic=mining-policy' },
        ],
      },
    ],
  },
  {
    type: 'dropdown', label: 'Resources', items: [
      { label: 'Methodology', href: '/methodology' },
      { label: 'Reports', href: '/blogs?type=publication' },
    ],
  },
  {
    type: 'dropdown', label: 'Latest', items: [
      { label: 'All Insights', href: '/blogs' },
      { label: 'News', href: '/blogs?type=news' },
      { label: 'Campaigns', href: '/campaigns' },
      { label: 'Impact Cases', href: '/blogs?type=impact-case' },
    ],
  },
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

              if (item.type === 'grouped-dropdown') {
                const allItems = item.groups.flatMap(g => g.items)
                const isActive = allItems.some(i => pathname.startsWith(i.href.split('?')[0]))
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
                      <div className="absolute top-full left-0 mt-1 bg-white text-[#111111] rounded shadow-lg py-2 min-w-[320px]">
                        {item.groups.map(group => (
                          <div key={group.label}>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 px-4 pt-3 pb-1">
                              {group.label}
                            </p>
                            {group.items.map(sub => (
                              <Link
                                key={sub.href + sub.label}
                                href={sub.href}
                                className="block px-4 py-2 hover:bg-gray-100 text-sm"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )
              }

              // regular dropdown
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
            {/* Data — flattened */}
            <span className="text-white/50 text-xs uppercase tracking-widest mt-1">Data</span>
            <Link href="/data" onClick={() => setMenuOpen(false)}>Agriculture &amp; Forestry</Link>
            <Link href="/data" onClick={() => setMenuOpen(false)}>Mining</Link>
            <Link href="/downloads?category=dataset&topic=mining" onClick={() => setMenuOpen(false)}>Mining Finance Data</Link>
            <Link href="/downloads?category=dataset&topic=agriculture" onClick={() => setMenuOpen(false)}>Agriculture &amp; Forestry Finance Data</Link>
            <Link href="/downloads?category=dataset&topic=mining-policy" onClick={() => setMenuOpen(false)}>Mining Policy Assessment</Link>
            <Link href="/downloads?category=dataset&topic=agriculture-policy" onClick={() => setMenuOpen(false)}>Agriculture &amp; Forestry Policy Assessment</Link>
            <Link href="/downloads?category=methodology&topic=mining" onClick={() => setMenuOpen(false)}>Finance Data Methodology — Mining</Link>
            <Link href="/downloads?category=methodology&topic=agriculture" onClick={() => setMenuOpen(false)}>Finance Data Methodology — Agriculture &amp; Forestry</Link>
            <Link href="/downloads?category=methodology&topic=agriculture-policy" onClick={() => setMenuOpen(false)}>Policy Assessment Methodology — Agriculture &amp; Forestry</Link>
            <Link href="/downloads?category=methodology&topic=mining-policy" onClick={() => setMenuOpen(false)}>Policy Assessment Methodology — Mining</Link>
            <Link href="/methodology" onClick={() => setMenuOpen(false)}>Methodology</Link>
            <Link href="/blogs?type=publication" onClick={() => setMenuOpen(false)}>Reports</Link>
            <Link href="/blogs" onClick={() => setMenuOpen(false)}>All Insights</Link>
            <Link href="/blogs?type=news" onClick={() => setMenuOpen(false)}>News</Link>
            <Link href="/campaigns" onClick={() => setMenuOpen(false)}>Campaigns</Link>
            <Link href="/blogs?type=impact-case" onClick={() => setMenuOpen(false)}>Impact Cases</Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)}>Contact Us</Link>
          </div>
        )}
      </div>
    </nav>
  )
}

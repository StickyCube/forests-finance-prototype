'use client'
import { useState, useMemo } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import allBlogs from '@/content/blogs.json'
import BlogCard from '@/components/BlogCard'

const types = ['All', 'Publications', 'Impact Cases', 'Campaigns', 'News']
const topics = ['All', 'Soft Commodities', 'Hard Commodities', 'Mining', 'Policy', 'Banking']
const regions = ['All', 'Southeast Asia', 'Central & West Africa', 'South America', 'Global']

// Sort by date descending once
const sortedBlogs = [...allBlogs].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
)
const featuredPosts = sortedBlogs.filter(b => b.featured).slice(0, 2)

export default function BlogsClient() {
  const params = useSearchParams()
  const router = useRouter()
  const [query, setQuery] = useState('')

  const type = params.get('type') || 'All'
  const topic = params.get('topic') || 'All'
  const region = params.get('region') || 'All'

  const setParam = (key: string, value: string) => {
    const p = new URLSearchParams(params.toString())
    if (value === 'All') p.delete(key)
    else p.set(key, value)
    router.push(`?${p.toString()}`)
  }

  const resetAll = () => {
    setQuery('')
    router.push('?')
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return sortedBlogs.filter(b => {
      if (type !== 'All' && b.tags.type !== type) return false
      if (topic !== 'All' && b.tags.topic !== topic) return false
      if (region !== 'All' && b.tags.region !== region) return false
      if (q) {
        const haystack = [b.title, b.excerpt, b.tags.type, b.tags.topic, b.tags.region]
          .join(' ')
          .toLowerCase()
        if (!haystack.includes(q)) return false
      }
      return true
    })
  }, [type, topic, region, query])

  const hasActiveFilters = type !== 'All' || topic !== 'All' || region !== 'All' || query.trim() !== ''

  const FilterPills = ({
    label,
    options,
    paramKey,
    active,
  }: {
    label: string
    options: string[]
    paramKey: string
    active: string
  }) => (
    <div className="flex flex-wrap gap-1.5 items-center">
      <span className="text-xs text-gray-400 font-semibold uppercase tracking-wide w-14 shrink-0">{label}</span>
      {options.map(opt => (
        <button
          key={opt}
          onClick={() => setParam(paramKey, opt)}
          className={`text-xs px-3 py-1 rounded-full border transition-colors ${
            active === opt
              ? 'bg-[#1a3a2a] text-white border-[#1a3a2a]'
              : 'bg-white text-gray-600 border-gray-200 hover:border-[#3B6D11]'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

      {/* Editors' Picks */}
      {featuredPosts.length > 0 && (
        <div className="mb-10">
          <h2 className="text-xs font-bold uppercase tracking-widest text-[#3B6D11] mb-4">Editors&apos; Picks</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {featuredPosts.map(blog => (
              <div key={blog.id} className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 flex flex-col">
                {/* Dark green placeholder with type label */}
                <div className="h-[260px] w-full bg-[#1a3a2a] flex items-center justify-center">
                  <span
                    className="text-white/60 tracking-widest text-sm font-bold uppercase"
                    style={{ fontFamily: 'var(--font-barlow)' }}
                  >
                    {blog.tags.type}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="text-xs font-medium bg-[#EAF3DE] text-[#3B6D11] px-2 py-0.5 rounded-full">{blog.tags.type}</span>
                    <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{blog.tags.region}</span>
                  </div>
                  <h3
                    className="text-[#1a3a2a] leading-snug mb-2 font-extrabold"
                    style={{ fontFamily: 'var(--font-barlow)', fontSize: 'clamp(18px,2.5vw,24px)' }}
                  >
                    {blog.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed flex-1">{blog.excerpt}</p>
                  <p className="text-xs text-gray-400 mt-3">
                    {new Date(blog.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-200 mb-8" />
        </div>
      )}

      {/* Filter bar */}
      <div className="mb-6 rounded-lg border border-gray-200 bg-gray-50 p-4 space-y-3">
        {/* Search */}
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search by keyword, bank name, region, topic…"
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:border-[#3B6D11]"
          />
        </div>

        <FilterPills label="Type" options={types} paramKey="type" active={type} />
        <FilterPills label="Topic" options={topics} paramKey="topic" active={topic} />
        <FilterPills label="Region" options={regions} paramKey="region" active={region} />
      </div>

      {/* Result count + sort */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-[#666]">
          {query.trim()
            ? `Showing ${filtered.length} result${filtered.length !== 1 ? 's' : ''} for "${query.trim()}"`
            : `Showing ${filtered.length} result${filtered.length !== 1 ? 's' : ''}`}
        </p>
        <span className="text-xs text-gray-400">Sort: Most Recent ↓</span>
      </div>

      {/* Grid or empty state */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 mb-4">No results found — try adjusting your filters or search term.</p>
          {hasActiveFilters && (
            <button
              onClick={resetAll}
              className="bg-[#1a3a2a] text-white text-sm font-semibold px-5 py-2 rounded hover:bg-[#2d5c3f] transition-colors"
            >
              Reset all filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(blog => <BlogCard key={blog.id} blog={blog} />)}
        </div>
      )}
    </div>
  )
}

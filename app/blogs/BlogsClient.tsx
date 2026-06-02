'use client'
import { useSearchParams, useRouter } from 'next/navigation'
import allBlogs from '@/content/blogs.json'
import BlogCard from '@/components/BlogCard'

const types = ['All', 'Publications', 'Impact Cases', 'Campaigns', 'News']
const topics = ['All', 'Soft Commodities', 'Hard Commodities', 'Mining', 'Policy', 'Banking']
const regions = ['All', 'Southeast Asia', 'Central & West Africa', 'South America', 'Global']

export default function BlogsClient() {
  const params = useSearchParams()
  const router = useRouter()

  const type = params.get('type') || 'All'
  const topic = params.get('topic') || 'All'
  const region = params.get('region') || 'All'

  const setParam = (key: string, value: string) => {
    const p = new URLSearchParams(params.toString())
    if (value === 'All') p.delete(key)
    else p.set(key, value)
    router.push(`?${p.toString()}`)
  }

  const filtered = allBlogs.filter(b => {
    if (type !== 'All' && b.tags.type !== type) return false
    if (topic !== 'All' && b.tags.topic !== topic) return false
    if (region !== 'All' && b.tags.region !== region) return false
    return true
  })

  const FilterPills = ({ label, options, paramKey, active }: { label: string; options: string[]; paramKey: string; active: string }) => (
    <div className="flex flex-wrap gap-2 items-center">
      <span className="text-xs text-gray-500 font-semibold uppercase tracking-wide mr-1">{label}:</span>
      {options.map(opt => (
        <button
          key={opt}
          onClick={() => setParam(paramKey, opt)}
          className={`text-sm px-3 py-1 rounded-full border transition-colors ${
            active === opt
              ? 'bg-[#1a3a2a] text-white border-[#1a3a2a]'
              : 'bg-white text-gray-600 border-gray-300 hover:border-[#3B6D11]'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="space-y-3 mb-10 p-5 bg-gray-50 rounded-lg border border-gray-200">
        <FilterPills label="Type" options={types} paramKey="type" active={type} />
        <FilterPills label="Topic" options={topics} paramKey="topic" active={topic} />
        <FilterPills label="Region" options={regions} paramKey="region" active={region} />
      </div>

      {filtered.length === 0 ? (
        <p className="text-gray-500 text-center py-16">No results match the selected filters.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(blog => <BlogCard key={blog.id} blog={blog} />)}
        </div>
      )}
    </div>
  )
}

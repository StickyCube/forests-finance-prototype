'use client'
import Image from 'next/image'
import { useSearchParams, useRouter } from 'next/navigation'
import allBlogs from '@/content/blogs.json'
import BlogCard from '@/components/BlogCard'

const types = ['All', 'Publications', 'Impact Cases', 'Campaigns', 'News']
const topics = ['All', 'Soft Commodities', 'Hard Commodities', 'Mining', 'Policy', 'Banking']
const regions = ['All', 'Southeast Asia', 'Central & West Africa', 'South America', 'Global']

const featuredPosts = allBlogs.filter(b => b.featured).slice(0, 2)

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
      {featuredPosts.length > 0 && (
        <div className="mb-10">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[#3B6D11] mb-4">Featured Posts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {featuredPosts.map(blog => (
              <div key={blog.id} className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 flex flex-col">
                <div className="relative h-[300px] w-full">
                  <Image src={blog.image} alt={blog.title} fill className="object-cover" unoptimized />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="text-xs font-medium bg-[#EAF3DE] text-[#3B6D11] px-2 py-0.5 rounded-full">{blog.tags.type}</span>
                    <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{blog.tags.region}</span>
                  </div>
                  <h3
                    className="text-[#1a3a2a] leading-tight mb-2"
                    style={{ fontFamily: 'var(--font-barlow)', fontWeight: 800, fontSize: 'clamp(20px,2.5vw,28px)', textTransform: 'uppercase' }}
                  >
                    {blog.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed flex-1">{blog.excerpt}</p>
                  <p className="text-xs text-gray-400 mt-3">{new Date(blog.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-200 mb-8" />
        </div>
      )}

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

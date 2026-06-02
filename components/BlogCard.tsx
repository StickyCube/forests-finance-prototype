type Blog = {
  id: string
  title: string
  slug: string
  date: string
  excerpt: string
  image: string
  tags: { type: string; topic: string; region: string }
}

export default function BlogCard({ blog }: { blog: Blog }) {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 flex flex-col">
      {/* Dark green placeholder with content type */}
      <div className="h-[200px] w-full bg-[#1a3a2a] flex items-center justify-center shrink-0">
        <span
          className="text-white/50 tracking-widest text-xs font-bold uppercase"
          style={{ fontFamily: 'var(--font-barlow)' }}
        >
          {blog.tags.type}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="text-xs font-medium bg-[#EAF3DE] text-[#3B6D11] px-2 py-0.5 rounded-full">{blog.tags.type}</span>
          <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{blog.tags.topic}</span>
          <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{blog.tags.region}</span>
        </div>
        <h3
          className="text-[#1a3a2a] leading-snug mb-2 font-extrabold"
          style={{ fontFamily: 'var(--font-barlow)', fontSize: '1.1rem' }}
        >
          {blog.title}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed flex-1">{blog.excerpt}</p>
        <p className="text-xs text-gray-400 mt-3">
          {new Date(blog.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
      </div>
    </div>
  )
}

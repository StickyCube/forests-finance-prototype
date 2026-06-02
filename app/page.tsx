import blogs from '@/content/blogs.json'
import stats from '@/content/stats.json'
import BlogCard from '@/components/BlogCard'

const latestBlogs = blogs.slice(0, 3)

const features = [
  {
    title: 'Identifying Trends',
    desc: 'We track financial flows to forest-risk companies year-on-year, revealing whether finance is increasing or declining and which institutions are responsible.',
    icon: '📈',
  },
  {
    title: 'Revealing Transaction Data',
    desc: 'Our database exposes the specific loans, underwriting deals, and investments that connect global finance to tropical deforestation.',
    icon: '🔍',
  },
  {
    title: 'Assessing Policies',
    desc: 'We score financial institutions on the strength and implementation of their no-deforestation policies across all forest-risk sectors.',
    icon: '📋',
  },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1a3a2a] text-white py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold leading-tight mb-6">Finance&apos;s Role in Deforestation</h1>
          <p className="text-xl text-white/80 leading-relaxed max-w-2xl mx-auto">
            The Forests &amp; Finance Coalition tracks the financial flows linking global banks and investors to companies driving tropical deforestation across seven commodity sectors.
          </p>
          <div className="flex justify-center gap-4 mt-10">
            <a href="/downloads" className="bg-[#3B6D11] text-white px-6 py-3 rounded font-semibold hover:bg-[#2d5409] transition-colors">
              Explore the Data
            </a>
            <a href="/blogs" className="border border-white/50 text-white px-6 py-3 rounded font-semibold hover:bg-white/10 transition-colors">
              Read the Research
            </a>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="bg-[#EAF3DE] py-10 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-3xl font-bold text-[#1a3a2a]">{stats.totalFinance}</p>
            <p className="text-sm text-gray-600 mt-1">Total finance tracked</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-[#1a3a2a]">{stats.numberOfBanks}</p>
            <p className="text-sm text-gray-600 mt-1">Financial institutions</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-[#1a3a2a]">{stats.numberOfCompanies}</p>
            <p className="text-sm text-gray-600 mt-1">Companies assessed</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-[#1a3a2a]">{stats.yearsTracked}</p>
            <p className="text-sm text-gray-600 mt-1">Years of data</p>
          </div>
        </div>
      </section>

      {/* Latest blogs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-[#1a3a2a]">Latest Research</h2>
          <a href="/blogs" className="text-[#3B6D11] font-semibold text-sm hover:underline">View all →</a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestBlogs.map(blog => <BlogCard key={blog.id} blog={blog} />)}
        </div>
      </section>

      {/* Feature blocks */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-[#1a3a2a] text-center mb-12">What We Do</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map(f => (
              <div key={f.title} className="bg-white rounded-lg p-8 shadow-sm border border-gray-100">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-bold text-[#1a3a2a] text-lg mb-3">{f.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coalition logos strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-center text-sm font-semibold text-gray-500 uppercase tracking-widest mb-8">Coalition Members</h2>
        <div className="flex flex-wrap justify-center gap-8 items-center">
          {['Rainforest Action Network', 'Global Witness', 'Profundo', 'Banktrack', 'Friends of the Earth'].map(name => (
            <div key={name} className="bg-gray-100 rounded px-6 py-3 text-gray-500 text-sm font-medium">
              {name}
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

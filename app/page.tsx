import blogs from '@/content/blogs.json'
import stats from '@/content/stats.json'
import members from '@/content/members.json'

// ── helpers ──────────────────────────────────────────────────────────────────

const getStartedItems = [
  {
    icon: '🌿',
    title: 'Track financial flows',
    desc: 'Follow the money from global banks and investors to companies driving deforestation across seven commodity sectors',
    bg: '#1a3a2a',
    href: '/data',
  },
  {
    icon: '📊',
    title: 'Assess bank and investor policies',
    desc: 'See how financial institutions score on environmental, social and governance policies linked to forest-risk',
    bg: '#3B6D11',
    href: '/data',
  },
  {
    icon: '🌍',
    title: 'Connect impacts to communities and forests',
    desc: 'Understand how financial decisions translate into real-world impacts on forests, biodiversity and indigenous rights',
    bg: '#0f6e56',
    href: '/blogs?type=impact-case',
  },
  {
    icon: '✊',
    title: 'Join our campaigns to transform finance',
    desc: 'Hold banks accountable and push for binding regulation of finance for forests and biodiversity',
    bg: '#e87722',
    href: '/campaigns',
  },
]

type Blog = typeof blogs[number]

function byType(type: string): Blog[] {
  return blogs.filter((b) => b.tags.type === type)
}

// ── compact card ─────────────────────────────────────────────────────────────

function CompactCard({ blog }: { blog: Blog }) {
  return (
    <div className="border-b border-gray-100 py-4 last:border-0">
      <span className="text-xs bg-[#EAF3DE] text-[#3B6D11] px-2 py-0.5 rounded-full font-medium">
        {blog.tags.type}
      </span>
      <p className="font-semibold text-[#1a3a2a] text-sm leading-snug mt-2 mb-1">
        {blog.title}
      </p>
      <p className="text-xs text-gray-400">{blog.date}</p>
      <p className="text-xs text-gray-600 mt-1 line-clamp-2">{blog.excerpt}</p>
    </div>
  )
}

// ── column ────────────────────────────────────────────────────────────────────

function BlogColumn({
  heading,
  posts,
  viewAllHref,
}: {
  heading: string
  posts: Blog[]
  viewAllHref: string
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-6 border-b border-gray-200 pb-3">
        <h2
          style={{
            fontFamily: 'var(--font-barlow)',
            fontWeight: 800,
            fontSize: 'clamp(22px,3vw,32px)',
            textTransform: 'uppercase',
          }}
          className="text-[#1a3a2a]"
        >
          {heading}
        </h2>
        <a
          href={viewAllHref}
          className="text-xs text-[#3B6D11] font-semibold hover:underline"
        >
          View all →
        </a>
      </div>
      {posts.length === 0 ? (
        <p className="text-sm text-gray-400 italic">No recent posts.</p>
      ) : (
        posts.map((b) => <CompactCard key={b.id} blog={b} />)
      )}
    </div>
  )
}

// ── page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const newsPosts = byType('News')
  const pubPosts = byType('Publications')
  const casePosts = byType('Impact Cases')

  return (
    <>
      {/* Hero */}
      <section className="bg-[#1a3a2a] text-white py-16 px-6 lg:px-20">
        <h1
          className="font-barlow font-extrabold uppercase leading-none mb-8"
          style={{ fontSize: 'clamp(42px, 5.5vw, 84px)' }}
        >
          TRACKING THE ROLE OF FINANCE IN DEFORESTATION
        </h1>
        <div className="flex flex-wrap items-baseline gap-3 mb-8">
          <span
            className="font-barlow font-extrabold text-[#3B6D11] leading-none"
            style={{ fontSize: 'clamp(36px, 5vw, 64px)', fontFamily: 'var(--font-barlow)' }}
          >
            $450 billion
          </span>
          <span className="text-white/80 text-lg leading-snug max-w-xl">
            in high-risk finance to sectors driving deforestation since the Paris Agreement
          </span>
        </div>
        <div className="flex gap-4 flex-wrap">
          <a
            href="/data"
            className="bg-[#3B6D11] text-white px-6 py-3 rounded font-semibold hover:bg-[#2d5409] transition-colors"
          >
            Explore the Data
          </a>
          <a
            href="/campaigns"
            className="border border-white text-white px-6 py-3 rounded font-semibold hover:bg-white/10 transition-colors"
          >
            Join Our Campaign
          </a>
        </div>
      </section>

      <div className="bg-[#111111] py-4 px-6 text-center">
        <p className="text-white text-base">
          Connecting banks and investors to the harmful impacts of their financing to hold them to account.
        </p>
      </div>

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

      {/* Get Started */}
      <section className="bg-[#EAF3DE] py-16 px-6 lg:px-20">
        <h2 className="text-2xl font-bold text-[#1a3a2a] mb-10">Get Started with Forests &amp; Finance</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {getStartedItems.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="flex flex-col gap-4 p-8 rounded-lg min-h-[280px] transition-opacity hover:opacity-90"
              style={{ backgroundColor: item.bg }}
            >
              <div className="text-3xl">{item.icon}</div>
              <p className="font-bold text-white text-base leading-snug">{item.title}</p>
              <p className="text-white/80 text-sm leading-relaxed flex-1">{item.desc}</p>
              <span className="text-white/60 text-xl mt-auto">→</span>
            </a>
          ))}
        </div>
      </section>

      {/* ── Change 3: Curated User Journey ── */}
      <section className="bg-white py-16 px-6 lg:px-20">
        <h2
          className="text-[#1a3a2a] mb-10 font-barlow font-extrabold uppercase"
          style={{ fontSize: 'clamp(36px, 4vw, 56px)' }}
        >
          EXPLORE THE DATA
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1 — Agriculture */}
          <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-100 border-l-4 border-l-[#1a3a2a]">
            <p className="text-xs font-bold uppercase tracking-widest text-[#3B6D11] mb-3">
              FOREST-RISK COMMODITIES
            </p>
            <h3 className="text-lg font-bold text-[#1a3a2a] leading-snug mb-3">
              &ldquo;Which banks, investors and companies are driving deforestation and human rights abuses in tropical forest regions?&rdquo;
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              Agriculture, beef, soy, palm oil, pulp &amp; paper, rubber and timber sectors across Southeast Asia, Central &amp; West Africa, and South America
            </p>
            <a
              href="/data"
              className="inline-block bg-[#1a3a2a] text-white font-semibold text-sm px-5 py-2.5 rounded hover:bg-[#2d5c3f] transition-colors"
            >
              Explore Agriculture &amp; Forestry →
            </a>
          </div>

          {/* Card 2 — Mining */}
          <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-100 border-l-4 border-l-[#e87722]">
            <p className="text-xs font-bold uppercase tracking-widest text-[#e87722] mb-3">
              METAL &amp; MINERAL MINING
            </p>
            <h3 className="text-lg font-bold text-[#1a3a2a] leading-snug mb-3">
              &ldquo;Which banks, investors and companies are fuelling the expansion of mining operations globally?&rdquo;
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              Transition mineral mining — copper, lithium, cobalt, nickel and gold — and the financial flows connecting institutions to forest-risk operations
            </p>
            <a
              href="/data"
              className="inline-block bg-[#e87722] text-white font-semibold text-sm px-5 py-2.5 rounded hover:bg-[#cf6a1a] transition-colors"
            >
              Explore Mining →
            </a>
          </div>
        </div>
      </section>

      {/* ── Change 4: Three-column Latest section ── */}
      <section className="bg-white py-16 px-6 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <BlogColumn
            heading="News"
            posts={newsPosts}
            viewAllHref="/blogs?type=News"
          />
          <BlogColumn
            heading="Publications"
            posts={pubPosts}
            viewAllHref="/blogs?type=Publications"
          />
          <BlogColumn
            heading="Cases"
            posts={casePosts}
            viewAllHref="/blogs?type=Impact+Cases"
          />
        </div>
      </section>

      {/* ── Change 5: About the Coalition (replaces Change 6 strip) ── */}
      <section className="bg-white py-20 px-6 lg:px-20">
        <h2
          className="text-[#1a3a2a] mb-12 font-barlow font-extrabold uppercase"
          style={{ fontSize: 'clamp(36px, 4vw, 56px)' }}
        >
          ABOUT THE COALITION
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: description */}
          <div>
            <p className="text-gray-700 leading-relaxed mb-4 text-[15px]">
              Forests &amp; Finance is an initiative by a coalition of campaign and research organisations working to expose and end the financial flows driving tropical deforestation.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4 text-[15px]">
              Our database tracks lending, underwriting, and investment flows from over 300 financial institutions to more than 350 companies operating in forest-risk sectors — including soy, palm oil, cattle, timber, pulp and paper, rubber, and mining.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4 text-[15px]">
              We publish our findings to hold financial institutions accountable and to equip journalists, researchers, civil society organisations, and policymakers with the evidence they need to drive change.
            </p>
          </div>

          {/* Right: member grid */}
          <div className="grid grid-cols-4 gap-3">
            {members.map((m) => (
              <a
                key={m.name}
                href={m.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="w-full h-16 bg-white border border-gray-200 rounded flex items-center justify-center p-2 hover:border-[#3B6D11] transition-colors">
                  <span className="text-[10px] text-gray-500 text-center leading-tight">
                    {m.name}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

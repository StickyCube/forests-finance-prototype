'use client'
import { useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import allDownloads from '@/content/downloads.json'

const filters = ['All', 'Datasets', 'Methodology', 'Reports']

const USE_CASES = [
  'Academic research',
  'Journalism',
  'NGO or civil society',
  'Financial institution',
  'Policy or government',
  'Education',
  'Other',
]

type Download = typeof allDownloads[0]

function DownloadCard({ item, onGateClick }: { item: Download; onGateClick: (item: Download) => void }) {
  const needsGate = item.category === 'dataset'
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex gap-2 mb-2">
            <span className={`text-xs font-bold px-2 py-0.5 rounded ${item.fileType === 'CSV' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}`}>
              {item.fileType}
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-600 capitalize">{item.category}</span>
          </div>
          <h3 className="font-semibold text-[#1a3a2a] leading-snug">{item.title}</h3>
        </div>
      </div>
      <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
      <p className="text-xs text-gray-400">Updated {new Date(item.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
      <button
        onClick={() => needsGate ? onGateClick(item) : undefined}
        className="mt-auto self-start bg-[#1a3a2a] text-white text-sm font-semibold px-4 py-2 rounded hover:bg-[#2d5c3f] transition-colors"
      >
        {needsGate ? 'Request Download' : 'Download'}
      </button>
    </div>
  )
}

function DownloadModal({ item, onClose }: { item: Download; onClose: () => void }) {
  const [form, setForm] = useState({ email: '', organisation: '', useCase: '', otherText: '' })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.organisation.trim()) e.organisation = 'Organisation required'
    if (!form.useCase) e.useCase = 'Please select a use case'
    if (form.useCase === 'Other' && !form.otherText.trim()) e.otherText = 'Please describe your use case'
    return e
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    console.log('Download gate submission:', { item: item.title, ...form })
    setSubmitted(true)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-8 relative" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl font-bold">×</button>
        {submitted ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">✓</div>
            <h3 className="text-xl font-bold text-[#1a3a2a] mb-2">Request received</h3>
            <p className="text-gray-600">Your download link for <strong>{item.title}</strong> has been logged. In a live environment, you would receive an email with the download link.</p>
            <button onClick={onClose} className="mt-6 bg-[#1a3a2a] text-white px-6 py-2 rounded font-semibold hover:bg-[#2d5c3f]">Close</button>
          </div>
        ) : (
          <>
            <h3 className="text-xl font-bold text-[#1a3a2a] mb-1">Request dataset access</h3>
            <p className="text-sm text-gray-500 mb-6">{item.title}</p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email address *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#3B6D11]"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Organisation *</label>
                <input
                  type="text"
                  value={form.organisation}
                  onChange={e => setForm(f => ({ ...f, organisation: e.target.value }))}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#3B6D11]"
                />
                {errors.organisation && <p className="text-red-500 text-xs mt-1">{errors.organisation}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Use case *</label>
                <select
                  value={form.useCase}
                  onChange={e => setForm(f => ({ ...f, useCase: e.target.value }))}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#3B6D11]"
                >
                  <option value="">Select a use case</option>
                  {USE_CASES.map(u => <option key={u} value={u}>{u}</option>)}
                </select>
                {errors.useCase && <p className="text-red-500 text-xs mt-1">{errors.useCase}</p>}
              </div>
              {form.useCase === 'Other' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Please describe your use case *</label>
                  <textarea
                    value={form.otherText}
                    onChange={e => setForm(f => ({ ...f, otherText: e.target.value }))}
                    rows={3}
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#3B6D11]"
                  />
                  {errors.otherText && <p className="text-red-500 text-xs mt-1">{errors.otherText}</p>}
                </div>
              )}
              <button type="submit" className="w-full bg-[#1a3a2a] text-white font-semibold py-2.5 rounded hover:bg-[#2d5c3f] transition-colors">
                Submit request
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

export default function DownloadsClient() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [gateItem, setGateItem] = useState<Download | null>(null)

  // URL params from nav links (category + topic) take precedence over pill filter
  const urlCategory = searchParams.get('category')
  const urlTopic = searchParams.get('topic')
  const urlFilter = searchParams.get('filter') || 'All'

  // Determine which pill appears active
  const activePill = (() => {
    if (urlCategory === 'dataset') return 'Datasets'
    if (urlCategory === 'methodology') return 'Methodology'
    if (urlCategory === 'report') return 'Reports'
    return urlFilter
  })()

  const setPill = (f: string) => {
    const p = new URLSearchParams()
    if (f !== 'All') p.set('filter', f)
    router.push(`?${p.toString()}`)
  }

  const filtered = allDownloads.filter(d => {
    // If nav-style category+topic params are present, filter by both
    if (urlCategory || urlTopic) {
      const catMatch = !urlCategory || d.category === urlCategory
      const topicMatch = !urlTopic || d.topic === urlTopic
      return catMatch && topicMatch
    }
    // Otherwise use pill filter
    if (urlFilter === 'All') return true
    if (urlFilter === 'Datasets') return d.category === 'dataset'
    if (urlFilter === 'Reports') return d.category === 'report'
    if (urlFilter === 'Methodology') return d.category === 'methodology'
    if (urlFilter === 'Agriculture & Forestry') return d.topic === 'agriculture' || d.topic === 'agriculture-policy'
    if (urlFilter === 'Mining') return d.topic === 'mining' || d.topic === 'mining-policy'
    return true
  })

  const datasets = filtered.filter(d => d.category === 'dataset')
  const rest = filtered.filter(d => d.category !== 'dataset')

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Filter pills */}
      <div className="flex flex-wrap gap-2 mb-10">
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setPill(f)}
            className={`text-sm px-4 py-1.5 rounded-full border transition-colors ${
              activePill === f
                ? 'bg-[#1a3a2a] text-white border-[#1a3a2a]'
                : 'bg-white text-gray-600 border-gray-300 hover:border-[#3B6D11]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Datasets — 4-column grid */}
      {datasets.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Datasets</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {datasets.map(item => (
              <DownloadCard key={item.id} item={item} onGateClick={setGateItem} />
            ))}
          </div>
        </div>
      )}

      {/* Methodology & Reports — 3-column grid */}
      {rest.length > 0 && (
        <div>
          {rest.some(d => d.category === 'methodology') && (
            <div className="mb-10">
              <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Methodology</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rest.filter(d => d.category === 'methodology').map(item => (
                  <DownloadCard key={item.id} item={item} onGateClick={setGateItem} />
                ))}
              </div>
            </div>
          )}
          {rest.some(d => d.category === 'report') && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Reports</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rest.filter(d => d.category === 'report').map(item => (
                  <DownloadCard key={item.id} item={item} onGateClick={setGateItem} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {gateItem && <DownloadModal item={gateItem} onClose={() => setGateItem(null)} />}
    </div>
  )
}

import { Suspense } from 'react'
import DownloadsClient from './DownloadsClient'

export default function DownloadsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#1a3a2a] text-white py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Downloads</h1>
          <p className="text-white/70">Datasets, reports and methodology documents from the Forests &amp; Finance database.</p>
        </div>
      </div>
      <Suspense>
        <DownloadsClient />
      </Suspense>
    </div>
  )
}

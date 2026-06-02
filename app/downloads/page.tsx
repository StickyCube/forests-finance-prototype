import { Suspense } from 'react'
import DownloadsClient from './DownloadsClient'

export default function DownloadsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#1a3a2a] text-white py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-barlow font-extrabold uppercase leading-none mb-2" style={{ fontSize: 'clamp(60px, 7vw, 80px)' }}>Downloads</h1>
          <p className="text-white/70">Datasets, reports and methodology documents from the Forests &amp; Finance database.</p>
        </div>
      </div>
      <Suspense>
        <DownloadsClient />
      </Suspense>
    </div>
  )
}

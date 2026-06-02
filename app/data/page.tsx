'use client'
import { useState } from 'react'
import agData from '@/content/data-agriculture.json'
import miningData from '@/content/data-mining.json'

// ── types ────────────────────────────────────────────────────────────────────

type Bank = { name: string; flag: string; [key: string]: string | number }
type Investor = { name: string; flag: string; shares: number; bonds: number }
type PolicyRow = { name: string; flag: string; credit: number; investment: number; environment: number; social: number; governance: number }
type Company = { name: string; flag: string; commodities: string[]; regions: string[]; credit: number; investment: number; risk: string }

type Dataset = {
  banks: Bank[]
  investors: Investor[]
  policyScores: PolicyRow[]
  highRiskCompanies: Company[]
}

// ── colour maps ───────────────────────────────────────────────────────────────

const agColors: Record<string, string> = {
  beef: '#5c5c2e', palmOil: '#cc3333', timber: '#3B6D11',
  pulpPaper: '#e87722', rubber: '#0f6e56', soy: '#d4a017',
}
const agKeys = ['beef', 'palmOil', 'timber', 'pulpPaper', 'rubber', 'soy']
const agLabels: Record<string, string> = {
  beef: 'Beef', palmOil: 'Palm Oil', timber: 'Timber',
  pulpPaper: 'Pulp & Paper', rubber: 'Rubber', soy: 'Soy',
}

const miningColors: Record<string, string> = {
  copper: '#e87722', lithium: '#0f6e56', cobalt: '#cc3333',
  nickel: '#3B6D11', gold: '#d4a017',
}
const miningKeys = ['copper', 'lithium', 'cobalt', 'nickel', 'gold']
const miningLabels: Record<string, string> = {
  copper: 'Copper', lithium: 'Lithium', cobalt: 'Cobalt',
  nickel: 'Nickel', gold: 'Gold',
}

// ── helpers ───────────────────────────────────────────────────────────────────

function fmt(n: number) {
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}bn`
  return `$${n}m`
}

function total(row: Bank, keys: string[]) {
  return keys.reduce((s, k) => s + ((row[k] as number) || 0), 0)
}

// ── Stacked horizontal bar chart ─────────────────────────────────────────────

function StackedBarSection({
  data,
  keys,
  colors,
  labels,
}: {
  data: Bank[]
  keys: string[]
  colors: Record<string, string>
  labels: Record<string, string>
}) {
  const top10 = data.slice(0, 10).map(row => {
    const r = row as Bank
    return { ...r, _total: total(r, keys), _label: `${r.flag} ${r.name}` }
  })

  return (
    <div className="w-full">
      {/* Legend */}
      <div className="flex flex-wrap gap-3 mb-4">
        {keys.map(k => (
          <span key={k} className="flex items-center gap-1.5 text-xs text-gray-600">
            <span className="w-3 h-3 rounded-sm inline-block" style={{ backgroundColor: colors[k] }} />
            {labels[k]}
          </span>
        ))}
      </div>
      {/* Rows */}
      <div className="space-y-1">
        {top10.map((row) => {
          const tot = row._total as number
          return (
            <div key={row.name} className="flex items-center gap-3">
              <span className="text-xs font-bold text-[#3B6D11] uppercase w-36 shrink-0 truncate">
                {row.flag} {row.name}
              </span>
              <div className="flex-1 h-6 bg-[#f0f0f0] rounded overflow-hidden flex">
                {keys.map(k => {
                  const val = ((row as Bank)[k] as number) || 0
                  const pct = tot > 0 ? (val / tot) * 100 : 0
                  return (
                    <div
                      key={k}
                      style={{ width: `${pct}%`, backgroundColor: colors[k] }}
                      title={`${labels[k]}: ${fmt(val)}`}
                    />
                  )
                })}
              </div>
              <span className="text-xs text-gray-600 w-16 text-right shrink-0">{fmt(tot)}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ── Investor bar chart ────────────────────────────────────────────────────────

function InvestorBarSection({ data }: { data: Investor[] }) {
  const top10 = data.slice(0, 10)
  const maxTotal = Math.max(...top10.map(r => r.shares + r.bonds))

  return (
    <div className="w-full">
      <div className="flex flex-wrap gap-3 mb-4">
        <span className="flex items-center gap-1.5 text-xs text-gray-600">
          <span className="w-3 h-3 rounded-sm inline-block bg-[#1a3a2a]" /> Shares (USD M)
        </span>
        <span className="flex items-center gap-1.5 text-xs text-gray-600">
          <span className="w-3 h-3 rounded-sm inline-block bg-[#0f6e56]" /> Bonds (USD M)
        </span>
      </div>
      <div className="space-y-1">
        {top10.map((row) => {
          const tot = row.shares + row.bonds
          const sharesPct = (row.shares / maxTotal) * 100
          const bondsPct = (row.bonds / maxTotal) * 100
          return (
            <div key={row.name} className="flex items-center gap-3">
              <span className="text-xs font-bold text-[#3B6D11] uppercase w-36 shrink-0 truncate">
                {row.flag} {row.name}
              </span>
              <div className="flex-1 h-6 bg-[#f0f0f0] rounded overflow-hidden flex">
                <div style={{ width: `${sharesPct}%`, backgroundColor: '#1a3a2a' }} title={`Shares: $${row.shares}m`} />
                <div style={{ width: `${bondsPct}%`, backgroundColor: '#0f6e56' }} title={`Bonds: $${row.bonds}m`} />
              </div>
              <span className="text-xs text-gray-600 w-16 text-right shrink-0">{fmt(tot)}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ── Policy Scores section ─────────────────────────────────────────────────────

function PolicySection({ data }: { data: PolicyRow[] }) {
  return (
    <div className="space-y-1">
      {data.map((row) => {
        const avg = Math.round((row.environment + row.social + row.governance) / 3)
        return (
          <div key={row.name} className="flex items-center gap-3 py-2 border-b border-gray-100">
            <span className="text-xs font-bold text-[#3B6D11] uppercase w-36 shrink-0 truncate">
              {row.flag} {row.name}
            </span>
            <span className="text-xs text-gray-500 w-20 text-right shrink-0">{row.credit.toLocaleString()}</span>
            <span className="text-xs text-gray-500 w-20 text-right shrink-0">{row.investment.toLocaleString()}</span>
            <div className="flex-1 h-6 bg-[#f0f0f0] rounded overflow-hidden flex">
              <div style={{ width: `${row.environment}%`, backgroundColor: '#e87722' }} title={`Environment: ${row.environment}%`} />
              <div style={{ width: `${row.social}%`, backgroundColor: '#d4a017' }} title={`Social: ${row.social}%`} />
              <div style={{ width: `${row.governance}%`, backgroundColor: '#0f6e56' }} title={`Governance: ${row.governance}%`} />
            </div>
            <span className="text-xs font-bold text-gray-700 w-10 text-right shrink-0">{avg}%</span>
          </div>
        )
      })}
    </div>
  )
}

// ── Pill toggle ───────────────────────────────────────────────────────────────

function PillToggle({
  options,
  active,
  onChange,
  large,
}: {
  options: string[]
  active: string
  onChange: (v: string) => void
  large?: boolean
}) {
  return (
    <div className="flex gap-2 flex-wrap">
      {options.map(opt => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`rounded-full font-semibold transition-colors ${
            large ? 'px-6 py-2.5 text-sm' : 'px-4 py-1.5 text-xs'
          } ${
            active === opt
              ? 'bg-[#1a3a2a] text-white'
              : 'border border-[#1a3a2a] text-[#1a3a2a] hover:bg-[#1a3a2a]/5'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}

// ── Barlow heading ────────────────────────────────────────────────────────────

function BarlowH2({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="text-[#1a3a2a] mb-6"
      style={{ fontFamily: 'var(--font-barlow)', fontWeight: 800, fontSize: 'clamp(28px,3.5vw,44px)', textTransform: 'uppercase' }}
    >
      {children}
    </h2>
  )
}

// ── Section divider ────────────────────────────────────────────────────────────

function SectionDivider() {
  return <div className="border-t-4 border-black my-2" />
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function DataPage() {
  const [sector, setSector] = useState<'Agriculture & Forestry' | 'Metal & Mineral Mining'>('Agriculture & Forestry')
  const [policyView, setPolicyView] = useState<'Banks' | 'Investors'>('Banks')

  const isAg = sector === 'Agriculture & Forestry'
  const dataset = (isAg ? agData : miningData) as unknown as Dataset
  const commodityKeys = isAg ? agKeys : miningKeys
  const commodityColors = isAg ? agColors : miningColors
  const commodityLabels = isAg ? agLabels : miningLabels

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="px-6 lg:px-20 pt-14 pb-6">
        <h1
          className="text-[#1a3a2a] leading-none mb-4"
          style={{ fontFamily: 'var(--font-barlow)', fontWeight: 800, fontSize: 'clamp(52px,7vw,100px)', textTransform: 'uppercase' }}
        >
          EXPLORE THE DATA
        </h1>
        <div className="border-t-4 border-black mb-8" />
        {/* Commodity toggle */}
        <PillToggle
          options={['Agriculture & Forestry', 'Metal & Mineral Mining']}
          active={sector}
          onChange={(v) => setSector(v as typeof sector)}
          large
        />
      </div>

      {/* Getting Started */}
      <div className="px-6 lg:px-20 py-6 bg-gray-50 flex flex-col md:flex-row md:items-center gap-6 justify-between">
        <p className="text-gray-700 text-sm leading-relaxed max-w-2xl">
          {isAg
            ? 'Explore the financial flows from banks and investors to companies operating in agriculture and forestry sectors linked to tropical deforestation — covering beef, soy, palm oil, timber, pulp & paper and rubber.'
            : 'Explore the financial flows from banks and investors to companies operating in metal and mineral mining sectors with operations in tropical forest regions — covering copper, lithium, cobalt, nickel and gold.'}
        </p>
        <a
          href="/downloads"
          className="shrink-0 bg-[#e87722] text-white font-bold px-6 py-3 rounded hover:bg-[#cf6a1a] transition-colors text-sm"
        >
          Download the Data →
        </a>
      </div>

      {/* Sticky anchor nav */}
      <div className="sticky top-16 z-40 bg-white border-b border-gray-200 px-6 lg:px-20">
        <div className="flex gap-6 text-xs font-bold uppercase tracking-wide py-3">
          <a href="#banks-investors" className="text-[#1a3a2a] hover:text-[#3B6D11]">Top Banks &amp; Investors</a>
          <a href="#policy-scores" className="text-[#1a3a2a] hover:text-[#3B6D11]">Policy Scores</a>
          <a href="#high-risk-companies" className="text-[#1a3a2a] hover:text-[#3B6D11]">High Risk Companies</a>
        </div>
      </div>

      <div className="px-6 lg:px-20 py-12 space-y-16">

        {/* Section 1 — Banks & Investors side by side */}
        <section id="banks-investors">
          <SectionDivider />
          <p className="text-[#444444] text-sm leading-relaxed mb-8 max-w-3xl">
            This research maps financial flows from banks and investors to over 300 companies driving tropical deforestation. Rankings cover banks providing credit and underwriting, and investors holding bonds and shares.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-8">
            <div>
              <BarlowH2>Top Banks</BarlowH2>
              <StackedBarSection
                data={dataset.banks}
                keys={commodityKeys}
                colors={commodityColors}
                labels={commodityLabels}
              />
            </div>
            <div>
              <BarlowH2>Top Investors</BarlowH2>
              <InvestorBarSection data={dataset.investors} />
            </div>
          </div>
        </section>

        {/* Section 2 — Policy Scores */}
        <section id="policy-scores">
          <SectionDivider />
          <div className="mt-8">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <BarlowH2>Policy Scores</BarlowH2>
              <PillToggle
                options={['Banks', 'Investors']}
                active={policyView}
                onChange={(v) => setPolicyView(v as 'Banks' | 'Investors')}
              />
            </div>
            <p className="text-[#444444] text-sm leading-relaxed mb-6 max-w-3xl">
              See how the largest banks and investors enabling forest-risk sectors score on their Environmental, Social and Governance policies — assessed for key forest-risk sectors and ordered by size of their exposure.
            </p>
            {/* Legend */}
            <div className="flex flex-wrap gap-4 mb-6">
              {[
                { label: 'Environment Score', color: '#e87722' },
                { label: 'Social Score', color: '#d4a017' },
                { label: 'Governance Score', color: '#0f6e56' },
              ].map(({ label, color }) => (
                <span key={label} className="flex items-center gap-1.5 text-xs text-gray-600">
                  <span className="w-3 h-3 rounded-sm inline-block" style={{ backgroundColor: color }} />
                  {label}
                </span>
              ))}
            </div>
            {/* Column headers */}
            <div className="flex items-center gap-3 mb-1 pb-1 border-b border-gray-300">
              <span className="text-xs font-bold text-gray-500 uppercase w-36 shrink-0">Institution</span>
              <span className="text-xs font-bold text-gray-500 uppercase w-20 text-right shrink-0">Credit (M)</span>
              <span className="text-xs font-bold text-gray-500 uppercase w-20 text-right shrink-0">Invest (M)</span>
              <span className="flex-1 text-xs font-bold text-gray-500 uppercase">Score breakdown</span>
              <span className="text-xs font-bold text-gray-500 uppercase w-10 text-right shrink-0">Avg</span>
            </div>
            <PolicySection data={dataset.policyScores} />
          </div>
        </section>

        {/* Section 3 — High Risk Companies */}
        <section id="high-risk-companies">
          <SectionDivider />
          <div className="mt-8">
            <BarlowH2>High Risk Companies</BarlowH2>
            <p className="text-[#444444] text-sm leading-relaxed mb-6 max-w-3xl">
              These companies are among the most heavily financed in sectors directly linked to tropical deforestation and human rights abuses. Finance flowing to these companies connects global banks to destruction on the ground.
            </p>
            {/* Column headers */}
            <div className="flex items-center gap-3 mb-1 pb-1 border-b border-gray-300 text-xs font-bold text-gray-500 uppercase">
              <span className="w-6 shrink-0">#</span>
              <span className="flex-1">Company</span>
              <span className="w-36 shrink-0 hidden md:block">Commodities</span>
              <span className="w-28 shrink-0 hidden lg:block">Regions</span>
              <span className="w-20 text-right shrink-0">Credit (M)</span>
              <span className="w-20 text-right shrink-0">Invest (M)</span>
              <span className="w-20 text-right shrink-0">Risk</span>
            </div>
            {dataset.highRiskCompanies.map((co, i) => (
              <div
                key={co.name}
                className="flex items-center gap-3 py-3 text-sm border-b border-gray-100"
                style={{ backgroundColor: i % 2 === 0 ? '#fafafa' : 'white' }}
              >
                <span className="w-6 text-xs text-gray-400 shrink-0">{i + 1}</span>
                <span className="flex-1 font-bold text-[#3B6D11] uppercase text-xs">{co.flag} {co.name}</span>
                <div className="w-36 shrink-0 hidden md:flex flex-wrap gap-1">
                  {co.commodities.map(c => (
                    <span key={c} className="text-[10px] bg-[#EAF3DE] text-[#3B6D11] px-1.5 py-0.5 rounded-full font-medium">{c}</span>
                  ))}
                </div>
                <div className="w-28 shrink-0 hidden lg:flex flex-wrap gap-1">
                  {co.regions.map(r => (
                    <span key={r} className="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-full">{r}</span>
                  ))}
                </div>
                <span className="w-20 text-right text-xs text-gray-600 shrink-0">{co.credit.toLocaleString()}</span>
                <span className="w-20 text-right text-xs text-gray-600 shrink-0">{co.investment.toLocaleString()}</span>
                <span className="w-20 text-right shrink-0">
                  <span
                    className="text-[10px] font-bold px-2 py-0.5 rounded"
                    style={{
                      backgroundColor: co.risk === 'VERY HIGH' ? '#8b0000' : '#cc3333',
                      color: 'white',
                    }}
                  >
                    {co.risk}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Take Action banner */}
      <section className="bg-[#1a3a2a] text-white px-6 lg:px-20 py-16 mt-8">
        <h2
          className="font-extrabold uppercase text-white leading-tight mb-2"
          style={{ fontFamily: 'var(--font-barlow)', fontSize: 'clamp(36px, 5vw, 72px)' }}
        >
          VOLUNTARY ACTION HAS FAILED.
        </h2>
        <h3
          className="font-extrabold uppercase text-white leading-tight mb-6"
          style={{ fontFamily: 'var(--font-barlow)', fontSize: 'clamp(22px, 3vw, 44px)' }}
        >
          IT&apos;S TIME TO REGULATE FINANCE AND HOLD THEM ACCOUNTABLE.
        </h3>
        <p className="text-white/80 text-base mb-8 max-w-xl">
          Add your voice and demand banks and investors stop financing deforestation.
        </p>
        <div className="flex gap-4 flex-wrap">
          <a href="/campaigns" className="bg-[#e87722] text-white font-bold px-6 py-3 rounded hover:bg-[#cf6a1a] transition-colors">
            Take Action
          </a>
          <a href="/contact" className="border border-white text-white font-bold px-6 py-3 rounded hover:bg-white/10 transition-colors">
            Contact the Coalition
          </a>
        </div>
      </section>
    </div>
  )
}

'use client'

import { useState } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'

type BankRow = Record<string, string | number>
type InvestorRow = { name: string; flag: string; shares: number; bonds: number }
type PolicyRow = { name: string; flag: string; credit: number; investment: number; environment: number; social: number; governance: number }
type CompanyRow = { name: string; flag: string; sector: string; totalFinance: number; risk: string }

type DataShape = {
  banks: BankRow[]
  investors: InvestorRow[]
  policyScores: PolicyRow[]
  riskiestCompanies: CompanyRow[]
}

type Props = {
  title: string
  sector: string
  data: DataShape
  commodityColors: Record<string, string>
  downloadId: string
}

function fmt(val: number) {
  if (val >= 1000) return `$${(val / 1000).toFixed(1)}bn`
  return `$${val}m`
}

export default function DataPageLayout({ title, data, commodityColors, downloadId }: Props) {
  const [_viewBy, setViewBy] = useState('credit')

  const commodityKeys = Object.keys(commodityColors)

  // Prepare banks chart data
  const banksChartData = data.banks.map(bank => {
    const row: Record<string, string | number> = { name: `${bank.flag} ${bank.name}` }
    let total = 0
    for (const key of commodityKeys) {
      const val = (bank[key] as number) ?? 0
      row[key] = val
      total += val
    }
    row.total = total
    return row
  }).sort((a, b) => (b.total as number) - (a.total as number))

  // Investors chart data
  const investorsChartData = data.investors.map(inv => ({
    name: `${inv.flag} ${inv.name}`,
    shares: inv.shares,
    bonds: inv.bonds,
    total: inv.shares + inv.bonds,
  })).sort((a, b) => b.total - a.total)

  const sections = [
    { id: 'banks', label: 'Top Banks' },
    { id: 'investors', label: 'Top Investors' },
    { id: 'policy-scores', label: 'Policy Scores' },
    { id: 'riskiest-companies', label: 'Riskiest Companies' },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Page title */}
      <div className="bg-white px-4 pt-12 pb-0">
        <div className="max-w-7xl mx-auto">
          <h1
            className="font-barlow font-extrabold uppercase text-[#1a3a2a] leading-none"
            style={{ fontSize: 'clamp(60px, 7vw, 100px)' }}
          >
            {title}
          </h1>
          <div className="border-t-4 border-black mt-4 mb-8" />
        </div>
      </div>

      {/* Getting Started */}
      <div className="max-w-7xl mx-auto px-4 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <p className="text-gray-700 leading-relaxed">
            This database tracks lending and investment by financial institutions to companies operating in forest-risk sectors. Data covers credit facilities, bond underwriting, share issuances and shareholdings.
          </p>
          <div>
            <a
              href={`/downloads?id=${downloadId}`}
              className="inline-block bg-[#e87722] text-white font-bold px-6 py-3 rounded hover:bg-[#cf6a1a] transition-colors"
            >
              Download the Data
            </a>
          </div>
        </div>
      </div>

      {/* Sticky anchor nav */}
      <div className="sticky top-16 z-40 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex gap-6 py-3 overflow-x-auto text-sm font-medium">
            {sections.map(s => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="whitespace-nowrap text-[#1a3a2a] hover:underline"
              >
                {s.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 space-y-20">

        {/* Section 1: Banks */}
        <section id="banks">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-[#1a3a2a]">Top Banks</h2>
            <select
              value={_viewBy}
              onChange={e => setViewBy(e.target.value)}
              className="border border-gray-300 rounded px-3 py-1.5 text-sm"
            >
              <option value="credit">Credit</option>
              <option value="shareholding">Shareholding</option>
            </select>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-4 mb-4">
            {commodityKeys.map(k => (
              <div key={k} className="flex items-center gap-1.5 text-xs capitalize">
                <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: commodityColors[k] }} />
                {k.replace(/([A-Z])/g, ' $1')}
              </div>
            ))}
          </div>

          <div style={{ height: data.banks.length * 44 + 20 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={banksChartData} layout="vertical" margin={{ left: 120, right: 80, top: 0, bottom: 0 }}>
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" width={120} tick={{ fontSize: 12 }} />
                <Tooltip
                  formatter={(value, name) => [fmt(Number(value)), String(name).replace(/([A-Z])/g, ' $1')]}
                />
                {commodityKeys.map(key => (
                  <Bar key={key} dataKey={key} stackId="a" fill={commodityColors[key]} barSize={28}>
                    {key === commodityKeys[commodityKeys.length - 1] &&
                      banksChartData.map((entry, idx) => (
                        <Cell key={idx} />
                      ))
                    }
                  </Bar>
                ))}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Section 2: Investors */}
        <section id="investors">
          <h2 className="text-2xl font-bold text-[#1a3a2a] mb-4">Top Investors</h2>
          <div className="flex flex-wrap gap-4 mb-4">
            <div className="flex items-center gap-1.5 text-xs"><div className="w-3 h-3 rounded-sm bg-blue-600" />Shares</div>
            <div className="flex items-center gap-1.5 text-xs"><div className="w-3 h-3 rounded-sm bg-teal-500" />Bonds</div>
          </div>
          <div style={{ height: data.investors.length * 44 + 20 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={investorsChartData} layout="vertical" margin={{ left: 120, right: 80, top: 0, bottom: 0 }}>
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" width={120} tick={{ fontSize: 12 }} />
                <Tooltip formatter={(value, name) => [fmt(Number(value)), String(name)]} />
                <Bar dataKey="shares" stackId="a" fill="#2563eb" barSize={28} name="Shares" />
                <Bar dataKey="bonds" stackId="a" fill="#14b8a6" barSize={28} name="Bonds" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Section 3: Policy Scores */}
        <section id="policy-scores">
          <h2 className="text-2xl font-bold text-[#1a3a2a] mb-4">Policy Scores</h2>
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-1.5 text-xs"><div className="w-3 h-3 rounded-sm" style={{ backgroundColor: '#e87722' }} />Environment Score</div>
            <div className="flex items-center gap-1.5 text-xs"><div className="w-3 h-3 rounded-sm" style={{ backgroundColor: '#f5a623' }} />Social Score</div>
            <div className="flex items-center gap-1.5 text-xs"><div className="w-3 h-3 rounded-sm" style={{ backgroundColor: '#0f6e56' }} />Governance Score</div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-left text-xs text-gray-500 uppercase tracking-wider">
                  <th className="py-2 pr-4">Institution</th>
                  <th className="py-2 pr-4">Credit (USD M)</th>
                  <th className="py-2 pr-4">Investment (USD M)</th>
                  <th className="py-2 pr-4 min-w-[200px]">ESG Bar</th>
                  <th className="py-2">Avg %</th>
                </tr>
              </thead>
              <tbody>
                {data.policyScores.map(row => {
                  const avg = Math.round((row.environment + row.social + row.governance) / 3)
                  return (
                    <tr key={row.name} className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-semibold text-[#0f6e56] uppercase text-xs">{row.flag} {row.name}</td>
                      <td className="py-3 pr-4">{row.credit.toLocaleString()}</td>
                      <td className="py-3 pr-4">{row.investment.toLocaleString()}</td>
                      <td className="py-3 pr-4">
                        <div className="flex h-5 rounded overflow-hidden bg-gray-100 min-w-[160px]">
                          <div style={{ width: `${row.environment}%`, backgroundColor: '#e87722' }} />
                          <div style={{ width: `${row.social}%`, backgroundColor: '#f5a623' }} />
                          <div style={{ width: `${row.governance}%`, backgroundColor: '#0f6e56' }} />
                        </div>
                      </td>
                      <td className="py-3 font-semibold">{avg}%</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 4: Riskiest Companies */}
        <section id="riskiest-companies">
          <h2 className="text-2xl font-bold text-[#1a3a2a] mb-6">Riskiest Companies</h2>
          <div className="space-y-3">
            {data.riskiestCompanies.map((company, idx) => (
              <div key={company.name} className="flex items-center gap-4 py-3 border-b border-gray-100">
                <span className="text-2xl font-bold text-gray-300 w-8 text-center">{idx + 1}</span>
                <div className="flex-1">
                  <span className="font-bold text-[#0f6e56] uppercase text-sm">{company.flag} {company.name}</span>
                </div>
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{company.sector}</span>
                <span className="text-sm font-semibold w-24 text-right">{fmt(company.totalFinance)}</span>
                <span
                  className={`text-xs font-bold px-2 py-1 rounded ${
                    company.risk === 'VERY HIGH'
                      ? 'bg-red-700 text-white'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {company.risk}
                </span>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  )
}

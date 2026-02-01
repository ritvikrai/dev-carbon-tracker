'use client'
import { useState } from 'react'
import { Leaf, Server, Cpu, Database, Cloud, TrendingDown, Zap } from 'lucide-react'

const MOCK_SERVICES = [
  { name: 'AWS EC2 Instances', type: 'compute', usage: 720, co2: 45.2, cost: 156, region: 'us-east-1' },
  { name: 'Vercel Deployments', type: 'hosting', usage: 1200000, co2: 12.8, cost: 20, region: 'Global CDN' },
  { name: 'MongoDB Atlas', type: 'database', usage: 50, co2: 8.4, cost: 57, region: 'us-east-1' },
  { name: 'GitHub Actions', type: 'ci/cd', usage: 340, co2: 5.2, cost: 0, region: 'Azure' },
  { name: 'S3 Storage', type: 'storage', usage: 250, co2: 2.1, cost: 6, region: 'us-east-1' },
]

export default function Home() {
  const [services] = useState(MOCK_SERVICES)
  const [showSuggestions, setShowSuggestions] = useState(false)

  const totalCO2 = services.reduce((sum, s) => sum + s.co2, 0)
  const totalCost = services.reduce((sum, s) => sum + s.cost, 0)
  const treesNeeded = Math.ceil(totalCO2 / 21)

  const typeIcons = { compute: Server, hosting: Cloud, database: Database, 'ci/cd': Cpu, storage: Database }

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-900 to-teal-900 p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
          <Leaf className="text-emerald-400" />
          Dev Carbon Tracker
        </h1>
        <p className="text-emerald-200 mb-8">Monitor your infrastructure's environmental impact</p>

        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-white/10 backdrop-blur rounded-xl p-5 text-center">
            <p className="text-emerald-300 text-sm">Total CO₂/month</p>
            <p className="text-3xl font-bold text-white">{totalCO2.toFixed(1)} kg</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-xl p-5 text-center">
            <p className="text-emerald-300 text-sm">Monthly Cost</p>
            <p className="text-3xl font-bold text-white">${totalCost}</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-xl p-5 text-center">
            <p className="text-emerald-300 text-sm">Trees to Offset</p>
            <p className="text-3xl font-bold text-white">{treesNeeded}</p>
          </div>
          <div className="bg-emerald-500/20 backdrop-blur rounded-xl p-5 text-center border border-emerald-400/30">
            <p className="text-emerald-300 text-sm">Green Score</p>
            <p className="text-3xl font-bold text-emerald-400">B+</p>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur rounded-xl overflow-hidden mb-6">
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <h3 className="text-white font-medium">Services Breakdown</h3>
            <button
              onClick={() => setShowSuggestions(!showSuggestions)}
              className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-lg text-sm flex items-center gap-2"
            >
              <Zap size={14} /> Optimization Tips
            </button>
          </div>
          <div className="divide-y divide-white/10">
            {services.map((service, i) => {
              const Icon = typeIcons[service.type]
              return (
                <div key={i} className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                      <Icon className="text-emerald-400" size={20} />
                    </div>
                    <div>
                      <p className="text-white font-medium">{service.name}</p>
                      <p className="text-emerald-300 text-sm">{service.region}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="text-right">
                      <p className="text-white font-medium">{service.co2} kg</p>
                      <p className="text-emerald-300 text-sm">CO₂/month</p>
                    </div>
                    <div className="w-24">
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-emerald-400 to-teal-400" 
                          style={{ width: `${(service.co2 / totalCO2) * 100}%` }} 
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {showSuggestions && (
          <div className="bg-emerald-500/10 border border-emerald-400/30 rounded-xl p-5">
            <h3 className="text-emerald-400 font-medium mb-3 flex items-center gap-2">
              <TrendingDown /> Optimization Suggestions
            </h3>
            <ul className="space-y-2 text-emerald-100">
              <li className="flex items-start gap-2">
                <span className="text-emerald-400">•</span>
                <span>Move EC2 to ARM-based instances (Graviton) - Save 40% CO₂ and 20% cost</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400">•</span>
                <span>Use spot instances for non-critical workloads - Save 70% cost</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400">•</span>
                <span>Switch to us-west-2 (hydro-powered) - 30% greener electricity</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400">•</span>
                <span>Implement auto-scaling to reduce idle compute - Est. 25% reduction</span>
              </li>
            </ul>
          </div>
        )}
      </div>
    </main>
  )
}

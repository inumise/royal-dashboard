import { useState, useEffect } from 'react'
import './App.css'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Crown, 
  TrendingUp, 
  TrendingDown, 
  Globe, 
  Newspaper, 
  DollarSign, 
  BarChart3, 
  Activity,
  Building2,
  Plane,
  Shield,
  Sun,
  Droplets,
  Zap,
  Target,
  Sparkles,
  TreePine,
  Leaf
} from 'lucide-react'
import { 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts'

const oilPriceData = [
  { month: 'Jul', price: 78, forecast: 79 },
  { month: 'Aug', price: 82, forecast: 81 },
  { month: 'Sep', price: 85, forecast: 84 },
  { month: 'Oct', price: 79, forecast: 82 },
  { month: 'Nov', price: 83, forecast: 85 },
  { month: 'Dec', price: 88, forecast: 87 },
  { month: 'Jan', price: 91, forecast: 90 },
]

const investmentData = [
  { sector: 'Technology', value: 35, color: '#D4AF37' },
  { sector: 'Real Estate', value: 25, color: '#C5A028' },
  { sector: 'Energy', value: 20, color: '#22c55e' },
  { sector: 'Healthcare', value: 12, color: '#DAA520' },
  { sector: 'Entertainment', value: 8, color: '#10b981' },
]

const vision2030Data = [
  { goal: 'Tourism Revenue', current: 67, target: 100 },
  { goal: 'Non-Oil GDP', current: 58, target: 100 },
  { goal: 'Women Workforce', current: 72, target: 100 },
  { goal: 'Renewable Energy', current: 45, target: 100 },
  { goal: 'Digital Economy', current: 81, target: 100 },
]

const globalMarkets = [
  { name: 'Tadawul', value: 12847.32, change: 2.4, up: true },
  { name: 'S&P 500', value: 5892.15, change: 0.8, up: true },
  { name: 'FTSE 100', value: 8234.67, change: -0.3, up: false },
  { name: 'Nikkei 225', value: 38456.12, change: 1.2, up: true },
  { name: 'Gold (oz)', value: 2089.50, change: 0.5, up: true },
]

const newsItems = [
  { 
    title: 'NEOM Announces New AI Research Center Partnership',
    source: 'Reuters',
    time: '2 hours ago',
    category: 'Technology',
    priority: 'high'
  },
  { 
    title: 'Saudi Aramco Reports Record Q4 Earnings',
    source: 'Bloomberg',
    time: '4 hours ago',
    category: 'Energy',
    priority: 'high'
  },
  { 
    title: 'Red Sea Project Phase 2 Ahead of Schedule',
    source: 'Arab News',
    time: '6 hours ago',
    category: 'Tourism',
    priority: 'medium'
  },
  { 
    title: 'PIF Acquires Stake in European Tech Firm',
    source: 'Financial Times',
    time: '8 hours ago',
    category: 'Investment',
    priority: 'high'
  },
]

const megaProjects = [
  { name: 'NEOM', progress: 34, budget: '$500B', status: 'On Track' },
  { name: 'The Line', progress: 28, budget: '$200B', status: 'On Track' },
  { name: 'Red Sea Project', progress: 62, budget: '$28B', status: 'Ahead' },
  { name: 'Qiddiya', progress: 45, budget: '$8B', status: 'On Track' },
  { name: 'Diriyah Gate', progress: 71, budget: '$20B', status: 'Ahead' },
]

const greeneryRegions = [
  { name: 'Riyadh Green', trees: '7.5M', progress: 68, area: 'Central' },
  { name: 'NEOM Forest', trees: '1.2M', progress: 45, area: 'Northwest' },
  { name: 'Red Sea Mangroves', trees: '3.8M', progress: 72, area: 'West Coast' },
  { name: 'AlUla Oasis', trees: '2.1M', progress: 58, area: 'Northwest' },
  { name: 'Eastern Province', trees: '4.2M', progress: 41, area: 'East' },
]

function SaudiArabiaMap() {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full">
      <defs>
        <linearGradient id="goldShine" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD700" stopOpacity="1" />
          <stop offset="25%" stopColor="#FFF8DC" stopOpacity="1" />
          <stop offset="50%" stopColor="#DAA520" stopOpacity="1" />
          <stop offset="75%" stopColor="#FFD700" stopOpacity="1" />
          <stop offset="100%" stopColor="#B8860B" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="greenGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#22c55e" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#15803d" stopOpacity="0.6" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="goldGlow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feFlood floodColor="#FFD700" floodOpacity="0.5"/>
          <feComposite in2="coloredBlur" operator="in"/>
          <feMerge>
            <feMergeNode/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <path
        d="M120,50 L180,40 L240,45 L300,60 L340,90 L360,140 L350,180 L320,220 L280,250 L220,260 L160,250 L100,220 L60,180 L50,140 L60,100 L80,70 Z"
        fill="#1a1a2e"
        stroke="url(#goldShine)"
        strokeWidth="3"
        filter="url(#goldGlow)"
      />
      
      <ellipse cx="200" cy="120" rx="35" ry="25" fill="url(#greenGradient)" opacity="0.9" className="animate-pulse">
        <animate attributeName="opacity" values="0.7;0.9;0.7" dur="3s" repeatCount="indefinite" />
      </ellipse>
      <text x="200" y="125" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="bold">Riyadh</text>
      
      <ellipse cx="130" cy="90" rx="25" ry="18" fill="url(#greenGradient)" opacity="0.8">
        <animate attributeName="opacity" values="0.6;0.8;0.6" dur="4s" repeatCount="indefinite" />
      </ellipse>
      <text x="130" y="95" textAnchor="middle" fill="#fff" fontSize="7">NEOM</text>
      
      <ellipse cx="100" cy="160" rx="28" ry="20" fill="url(#greenGradient)" opacity="0.85">
        <animate attributeName="opacity" values="0.65;0.85;0.65" dur="3.5s" repeatCount="indefinite" />
      </ellipse>
      <text x="100" y="165" textAnchor="middle" fill="#fff" fontSize="7">Red Sea</text>
      
      <ellipse cx="150" cy="130" rx="20" ry="15" fill="url(#greenGradient)" opacity="0.75">
        <animate attributeName="opacity" values="0.55;0.75;0.55" dur="4.5s" repeatCount="indefinite" />
      </ellipse>
      <text x="150" y="135" textAnchor="middle" fill="#fff" fontSize="6">AlUla</text>
      
      <ellipse cx="300" cy="150" rx="30" ry="22" fill="url(#greenGradient)" opacity="0.7">
        <animate attributeName="opacity" values="0.5;0.7;0.5" dur="5s" repeatCount="indefinite" />
      </ellipse>
      <text x="300" y="155" textAnchor="middle" fill="#fff" fontSize="7">Eastern</text>
      
      <circle cx="200" cy="120" r="4" fill="#FFD700" filter="url(#glow)">
        <animate attributeName="r" values="3;5;3" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="130" cy="90" r="3" fill="#FFD700" filter="url(#glow)">
        <animate attributeName="r" values="2;4;2" dur="2.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="100" cy="160" r="3" fill="#FFD700" filter="url(#glow)">
        <animate attributeName="r" values="2;4;2" dur="3s" repeatCount="indefinite" />
      </circle>
    </svg>
  )
}

function App() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [aiInsight, setAiInsight] = useState('')

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const insights = [
      "AI Analysis: Oil prices projected to rise 3.2% next week based on OPEC+ signals",
      "AI Alert: Optimal window for tech sector investment detected in Asian markets",
      "AI Forecast: Tourism metrics exceeding Vision 2030 quarterly targets by 12%",
      "AI Insight: Renewable energy investments showing 18% higher ROI than projected",
      "AI Update: Saudi Green Initiative has planted 18.8M trees - 37% of 2030 target"
    ]
    let index = 0
    setAiInsight(insights[0])
    const insightTimer = setInterval(() => {
      index = (index + 1) % insights.length
      setAiInsight(insights[index])
    }, 5000)
    return () => clearInterval(insightTimer)
  }, [])

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit',
      hour12: true 
    })
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-950/30 to-slate-900">
      <header className="border-b border-amber-500/30 bg-gradient-to-r from-slate-900/95 via-emerald-950/50 to-slate-900/95 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 md:px-6 py-3 md:py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3 md:gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-300 via-amber-400 to-yellow-600 rounded-full blur-md opacity-60" />
                <Crown className="h-8 w-8 md:h-10 md:w-10 text-amber-300 relative z-10 drop-shadow-lg" style={{filter: 'drop-shadow(0 0 8px rgba(255,215,0,0.6))'}} />
                <div className="absolute -top-1 -right-1 h-3 w-3 bg-emerald-400 rounded-full animate-pulse shadow-lg shadow-emerald-400/50" />
              </div>
              <div className="text-center md:text-left">
                <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-400 bg-clip-text text-transparent drop-shadow-sm" style={{textShadow: '0 0 30px rgba(255,215,0,0.3)'}}>
                  Royal Intelligence Dashboard
                </h1>
                <p className="text-xs md:text-sm text-emerald-300/80">Kingdom of Saudi Arabia - Executive Command Center</p>
              </div>
            </div>
            <div className="text-center md:text-right">
              <div className="text-2xl md:text-3xl font-mono bg-gradient-to-r from-yellow-300 via-amber-200 to-yellow-400 bg-clip-text text-transparent tracking-wider" style={{textShadow: '0 0 20px rgba(255,215,0,0.4)'}}>
                {formatTime(currentTime)}
              </div>
              <div className="text-xs md:text-sm text-slate-300">{formatDate(currentTime)}</div>
              <div className="flex items-center gap-2 mt-1 justify-center md:justify-end">
                <Sun className="h-4 w-4 text-amber-300" />
                <span className="text-xs md:text-sm text-emerald-200">Riyadh: 28°C</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="bg-gradient-to-r from-emerald-900/40 via-amber-800/20 to-emerald-900/40 border-b border-emerald-700/30">
        <div className="container mx-auto px-4 md:px-6 py-2 md:py-3">
          <div className="flex items-center gap-2 md:gap-3 justify-center md:justify-start">
            <Sparkles className="h-4 w-4 md:h-5 md:w-5 text-amber-300 animate-pulse" />
            <span className="text-xs md:text-sm text-amber-100 font-medium text-center">{aiInsight}</span>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 md:px-6 py-4 md:py-8">
        <Card className="mb-6 md:mb-8 bg-gradient-to-br from-slate-800/80 via-emerald-900/30 to-slate-800/80 border-2 border-amber-500/30 shadow-xl shadow-amber-500/10 overflow-hidden">
          <CardHeader className="pb-2 md:pb-4">
            <CardTitle className="text-lg md:text-xl bg-gradient-to-r from-yellow-200 via-emerald-300 to-yellow-200 bg-clip-text text-transparent flex items-center gap-2">
              <TreePine className="h-5 w-5 md:h-6 md:w-6 text-emerald-400" />
              Saudi Green Initiative - Transformation Map
            </CardTitle>
            <CardDescription className="text-emerald-300/70 text-xs md:text-sm">50 billion trees by 2030 - Real-time progress tracking</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
              <div className="h-48 md:h-64 bg-gradient-to-br from-slate-900/50 to-emerald-950/30 rounded-xl p-2 md:p-4 border border-emerald-700/30">
                <SaudiArabiaMap />
              </div>
              <div className="space-y-2 md:space-y-3">
                {greeneryRegions.map((region) => (
                  <div key={region.name} className="bg-gradient-to-r from-slate-800/60 to-emerald-900/30 rounded-lg p-2 md:p-3 border border-emerald-700/20">
                    <div className="flex items-center justify-between mb-1 md:mb-2">
                      <div className="flex items-center gap-2">
                        <Leaf className="h-3 w-3 md:h-4 md:w-4 text-emerald-400" />
                        <span className="text-xs md:text-sm font-medium text-white">{region.name}</span>
                      </div>
                      <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30 text-xs">
                        {region.trees} trees
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={region.progress} className="h-2 flex-1 bg-slate-700" />
                      <span className="text-xs text-emerald-400 font-bold w-10 text-right">{region.progress}%</span>
                    </div>
                  </div>
                ))}
                <div className="mt-3 md:mt-4 p-3 md:p-4 bg-gradient-to-r from-amber-900/30 via-emerald-900/20 to-amber-900/30 rounded-xl border border-amber-500/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs md:text-sm text-slate-300">Total Trees Planted</div>
                      <div className="text-xl md:text-2xl font-bold bg-gradient-to-r from-emerald-300 to-emerald-500 bg-clip-text text-transparent">18.8 Million</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs md:text-sm text-slate-300">2030 Target</div>
                      <div className="text-xl md:text-2xl font-bold bg-gradient-to-r from-yellow-300 to-amber-400 bg-clip-text text-transparent">50 Billion</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 md:gap-4 mb-6 md:mb-8">
          {globalMarkets.map((market) => (
            <Card key={market.name} className="bg-gradient-to-br from-slate-800/70 to-emerald-900/20 border border-amber-500/20 hover:border-amber-400/40 transition-all shadow-lg hover:shadow-amber-500/10">
              <CardContent className="p-2 md:p-4">
                <div className="flex items-center justify-between mb-1 md:mb-2">
                  <span className="text-slate-300 text-xs md:text-sm truncate">{market.name}</span>
                  {market.up ? (
                    <TrendingUp className="h-3 w-3 md:h-4 md:w-4 text-emerald-400" />
                  ) : (
                    <TrendingDown className="h-3 w-3 md:h-4 md:w-4 text-red-400" />
                  )}
                </div>
                <div className="text-sm md:text-xl font-bold text-white">{market.value.toLocaleString()}</div>
                <div className={`text-xs md:text-sm ${market.up ? 'text-emerald-400' : 'text-red-400'}`}>
                  {market.up ? '+' : ''}{market.change}%
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="overview" className="space-y-4 md:space-y-6">
          <TabsList className="bg-gradient-to-r from-slate-800/80 to-emerald-900/30 border border-amber-500/20 flex-wrap h-auto p-1">
            <TabsTrigger value="overview" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600/50 data-[state=active]:to-emerald-600/30 data-[state=active]:text-amber-200 text-xs md:text-sm">
              <Activity className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="investments" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600/50 data-[state=active]:to-emerald-600/30 data-[state=active]:text-amber-200 text-xs md:text-sm">
              <DollarSign className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
              Investments
            </TabsTrigger>
            <TabsTrigger value="vision2030" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600/50 data-[state=active]:to-emerald-600/30 data-[state=active]:text-amber-200 text-xs md:text-sm">
              <Target className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
              Vision 2030
            </TabsTrigger>
            <TabsTrigger value="projects" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600/50 data-[state=active]:to-emerald-600/30 data-[state=active]:text-amber-200 text-xs md:text-sm">
              <Building2 className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
              Mega Projects
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4 md:space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
              <Card className="lg:col-span-2 bg-gradient-to-br from-slate-800/70 to-emerald-900/20 border border-amber-500/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base md:text-lg bg-gradient-to-r from-yellow-200 to-amber-300 bg-clip-text text-transparent flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 md:h-5 md:w-5 text-amber-400" />
                    Oil Price Trends & AI Forecast
                  </CardTitle>
                  <CardDescription className="text-xs md:text-sm">Brent Crude (USD/barrel) with predictive analysis</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={oilPriceData}>
                      <defs>
                        <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#22c55e" stopOpacity={0.1}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="month" stroke="#94a3b8" fontSize={10} />
                      <YAxis stroke="#94a3b8" domain={[70, 100]} fontSize={10} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1e293b', 
                          border: '1px solid #22c55e',
                          borderRadius: '8px',
                          fontSize: '12px'
                        }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="price" 
                        stroke="#D4AF37" 
                        strokeWidth={2}
                        fillOpacity={1} 
                        fill="url(#colorPrice)" 
                        name="Actual Price"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="forecast" 
                        stroke="#22c55e" 
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        dot={false}
                        name="AI Forecast"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-slate-800/70 to-emerald-900/20 border border-amber-500/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base md:text-lg bg-gradient-to-r from-yellow-200 to-amber-300 bg-clip-text text-transparent flex items-center gap-2">
                    <Newspaper className="h-4 w-4 md:h-5 md:w-5 text-amber-400" />
                    Priority Intelligence
                  </CardTitle>
                  <CardDescription className="text-xs md:text-sm">AI-curated news feed</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 md:space-y-3">
                  {newsItems.map((news, index) => (
                    <div 
                      key={index} 
                      className="p-2 md:p-3 rounded-lg bg-gradient-to-r from-slate-700/50 to-emerald-900/20 hover:from-slate-700/70 hover:to-emerald-800/30 transition-all cursor-pointer border-l-2 border-amber-500"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${
                            news.priority === 'high' 
                              ? 'border-amber-400 text-amber-300' 
                              : 'border-emerald-500 text-emerald-400'
                          }`}
                        >
                          {news.category}
                        </Badge>
                        <span className="text-xs text-slate-400">{news.time}</span>
                      </div>
                      <p className="text-xs md:text-sm text-slate-200 line-clamp-2">{news.title}</p>
                      <p className="text-xs text-slate-400 mt-1">{news.source}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4">
              <Card className="bg-gradient-to-br from-emerald-800/40 to-slate-800/60 border border-emerald-500/30 shadow-lg shadow-emerald-500/10">
                <CardContent className="p-3 md:p-6">
                  <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                    <div className="p-1.5 md:p-2 bg-emerald-500/30 rounded-lg">
                      <Droplets className="h-4 w-4 md:h-6 md:w-6 text-emerald-300" />
                    </div>
                    <span className="text-slate-300 text-xs md:text-sm">Oil Production</span>
                  </div>
                  <div className="text-xl md:text-3xl font-bold text-white">9.2M</div>
                  <div className="text-xs md:text-sm text-emerald-400">barrels/day</div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-amber-800/40 to-slate-800/60 border border-amber-500/30 shadow-lg shadow-amber-500/10">
                <CardContent className="p-3 md:p-6">
                  <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                    <div className="p-1.5 md:p-2 bg-amber-500/30 rounded-lg">
                      <DollarSign className="h-4 w-4 md:h-6 md:w-6 text-amber-300" />
                    </div>
                    <span className="text-slate-300 text-xs md:text-sm">PIF Assets</span>
                  </div>
                  <div className="text-xl md:text-3xl font-bold bg-gradient-to-r from-yellow-200 to-amber-400 bg-clip-text text-transparent">$930B</div>
                  <div className="text-xs md:text-sm text-amber-400">+12.4% YTD</div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-emerald-700/40 to-slate-800/60 border border-emerald-400/30 shadow-lg shadow-emerald-400/10">
                <CardContent className="p-3 md:p-6">
                  <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                    <div className="p-1.5 md:p-2 bg-emerald-400/30 rounded-lg">
                      <Plane className="h-4 w-4 md:h-6 md:w-6 text-emerald-300" />
                    </div>
                    <span className="text-slate-300 text-xs md:text-sm">Tourism</span>
                  </div>
                  <div className="text-xl md:text-3xl font-bold text-white">27.4M</div>
                  <div className="text-xs md:text-sm text-emerald-400">visitors YTD</div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-amber-700/40 to-emerald-900/40 border border-amber-400/30 shadow-lg shadow-amber-400/10">
                <CardContent className="p-3 md:p-6">
                  <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                    <div className="p-1.5 md:p-2 bg-amber-400/30 rounded-lg">
                      <Zap className="h-4 w-4 md:h-6 md:w-6 text-amber-300" />
                    </div>
                    <span className="text-slate-300 text-xs md:text-sm">Renewable</span>
                  </div>
                  <div className="text-xl md:text-3xl font-bold text-white">18.2 GW</div>
                  <div className="text-xs md:text-sm text-emerald-400">capacity</div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="investments" className="space-y-4 md:space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
              <Card className="bg-gradient-to-br from-slate-800/70 to-emerald-900/20 border border-amber-500/20">
                <CardHeader>
                  <CardTitle className="text-base md:text-lg bg-gradient-to-r from-yellow-200 to-amber-300 bg-clip-text text-transparent">Portfolio Allocation</CardTitle>
                  <CardDescription className="text-xs md:text-sm">PIF Investment Distribution by Sector</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={investmentData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {investmentData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1e293b', 
                          border: '1px solid #22c55e',
                          borderRadius: '8px',
                          fontSize: '12px'
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    {investmentData.map((item) => (
                      <div key={item.sector} className="flex items-center gap-2">
                        <div 
                          className="w-2 h-2 md:w-3 md:h-3 rounded-full" 
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-xs md:text-sm text-slate-300">{item.sector}: {item.value}%</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-slate-800/70 to-emerald-900/20 border border-amber-500/20">
                <CardHeader>
                  <CardTitle className="text-base md:text-lg bg-gradient-to-r from-yellow-200 to-amber-300 bg-clip-text text-transparent">Key Holdings</CardTitle>
                  <CardDescription className="text-xs md:text-sm">Major international investments</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 md:space-y-4">
                  {[
                    { name: 'Lucid Motors', stake: '61%', value: '$4.2B', change: '+8.3%' },
                    { name: 'Uber Technologies', stake: '3.5%', value: '$3.8B', change: '+12.1%' },
                    { name: 'Electronic Arts', stake: '9.8%', value: '$2.9B', change: '+5.7%' },
                    { name: 'Nintendo', stake: '8.3%', value: '$2.1B', change: '+15.2%' },
                    { name: 'Carnival Corp', stake: '12.1%', value: '$1.8B', change: '+22.4%' },
                  ].map((holding) => (
                    <div 
                      key={holding.name}
                      className="flex items-center justify-between p-2 md:p-3 rounded-lg bg-gradient-to-r from-slate-700/50 to-emerald-900/20 hover:from-slate-700/70 transition-all"
                    >
                      <div>
                        <div className="font-medium text-white text-xs md:text-sm">{holding.name}</div>
                        <div className="text-xs text-slate-400">Stake: {holding.stake}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-amber-300 text-xs md:text-sm">{holding.value}</div>
                        <div className="text-xs text-emerald-400">{holding.change}</div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="vision2030" className="space-y-4 md:space-y-6">
            <Card className="bg-gradient-to-br from-slate-800/70 to-emerald-900/20 border border-amber-500/20">
              <CardHeader>
                <CardTitle className="text-base md:text-lg bg-gradient-to-r from-yellow-200 via-emerald-300 to-amber-300 bg-clip-text text-transparent flex items-center gap-2">
                  <Target className="h-4 w-4 md:h-5 md:w-5 text-amber-400" />
                  Vision 2030 Progress Tracker
                </CardTitle>
                <CardDescription className="text-xs md:text-sm">Real-time monitoring of national transformation goals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 md:space-y-6">
                  {vision2030Data.map((goal) => (
                    <div key={goal.goal} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-200 font-medium text-xs md:text-sm">{goal.goal}</span>
                        <span className="text-amber-300 font-bold text-xs md:text-sm">{goal.current}%</span>
                      </div>
                      <div className="relative h-3 md:h-4 bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className="absolute top-0 left-0 h-full bg-gradient-to-r from-amber-500 via-emerald-500 to-amber-400 rounded-full transition-all duration-500"
                          style={{ width: `${goal.current}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="projects" className="space-y-4 md:space-y-6">
            <div className="grid grid-cols-1 gap-3 md:gap-4">
              {megaProjects.map((project) => (
                <Card key={project.name} className="bg-gradient-to-br from-slate-800/70 to-emerald-900/20 border border-amber-500/20 hover:border-amber-400/40 transition-all">
                  <CardContent className="p-3 md:p-6">
                    <div className="flex items-center justify-between mb-3 md:mb-4">
                      <div className="flex items-center gap-2 md:gap-4">
                        <div className="p-2 md:p-3 bg-gradient-to-br from-amber-500/30 to-emerald-500/20 rounded-xl">
                          <Building2 className="h-5 w-5 md:h-8 md:w-8 text-amber-300" />
                        </div>
                        <div>
                          <h3 className="text-base md:text-xl font-bold text-white">{project.name}</h3>
                          <p className="text-slate-400 text-xs md:text-sm">Budget: {project.budget}</p>
                        </div>
                      </div>
                      <Badge 
                        className={`text-xs ${
                          project.status === 'Ahead' 
                            ? 'bg-emerald-500/30 text-emerald-300 border-emerald-400/50' 
                            : 'bg-amber-500/30 text-amber-300 border-amber-400/50'
                        }`}
                      >
                        {project.status}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs md:text-sm">
                        <span className="text-slate-400">Progress</span>
                        <span className="text-amber-300 font-bold">{project.progress}%</span>
                      </div>
                      <div className="relative h-3 md:h-4 bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className="absolute top-0 left-0 h-full bg-gradient-to-r from-amber-500 via-emerald-400 to-amber-400 rounded-full transition-all duration-500"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <footer className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-emerald-800/30">
          <div className="flex flex-col md:flex-row items-center justify-between gap-2 text-slate-400 text-xs md:text-sm">
            <div className="flex items-center gap-2">
              <Shield className="h-3 w-3 md:h-4 md:w-4 text-amber-400" />
              <span>Secure Connection - Classification: Royal Eyes Only</span>
            </div>
            <div className="flex items-center gap-2 md:gap-4">
              <span className="text-emerald-400">Powered by Advanced AI Analytics</span>
              <Globe className="h-3 w-3 md:h-4 md:w-4 text-amber-400" />
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default App

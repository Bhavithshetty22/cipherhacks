import { motion } from 'framer-motion'
import { Mail, ShieldX, AlertTriangle, ShieldCheck, TrendingUp, TrendingDown, Globe, Info } from 'lucide-react'

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } }

const stats = [
  { label: 'Total Messages', value: '1,248,392', icon: Mail, color: 'text-primary', trend: '+12.4%', trendUp: true },
  { label: 'High Risk', value: '428', icon: ShieldX, color: 'text-danger', trend: '+5.1%', trendUp: false, accent: 'border-l-danger' },
  { label: 'Suspicious', value: '1,502', icon: AlertTriangle, color: 'text-warning', trend: '-2.8%', trendUp: true, accent: 'border-l-warning' },
  { label: 'Safe Traffic', value: '1.19M', icon: ShieldCheck, color: 'text-success', trend: '+15.2%', trendUp: true, accent: 'border-l-success' },
]

const threatTypes = [
  { label: 'Phishing', pct: 75, color: 'bg-primary' },
  { label: 'Malware', pct: 45, color: 'bg-danger' },
  { label: 'Social Eng.', pct: 30, color: 'bg-warning' },
  { label: 'Brute Force', pct: 15, color: 'bg-slate-400' },
]

const languages = [
  { code: 'HI', label: 'Hindi', pct: 38, color: 'bg-primary' },
  { code: 'BN', label: 'Bengali', pct: 22, color: 'bg-purple-500' },
  { code: 'TE', label: 'Telugu', pct: 16, color: 'bg-warning' },
  { code: 'EN', label: 'English', pct: 12, color: 'bg-success' },
  { code: 'TA', label: 'Tamil', pct: 8, color: 'bg-danger' },
  { code: 'KN', label: 'Kannada', pct: 4, color: 'bg-slate-400' },
]

const alerts = [
  { severity: 'CRITICAL', type: 'SQL Injection Attempt', ip: '192.168.1.104', dest: 'Auth-Server-01', time: '2 min ago', color: 'bg-danger/10 text-danger' },
  { severity: 'MEDIUM', type: 'Multiple Login Failures', ip: '45.22.193.12', dest: 'User-Dashboard', time: '14 min ago', color: 'bg-warning/10 text-warning' },
  { severity: 'INFO', type: 'Firewall Rules Updated', ip: 'System Admin', dest: 'Edge-Gateway-V2', time: '32 min ago', color: 'bg-success/10 text-success' },
  { severity: 'HIGH', type: 'Voice Phishing Detected', ip: 'VoIP: +91-80XX', dest: 'End User-Mobile', time: '48 min ago', color: 'bg-danger/10 text-danger' },
]

// Minimal SVG area chart
function MiniChart() {
  return (
    <svg viewBox="0 0 100 40" className="w-full h-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="chartGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#00d0ff" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#00d0ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 40 Q5 20 10 30 T20 25 T30 15 T40 35 T50 10 T60 25 T70 5 T80 20 T90 30 T100 15 V40 H0 Z" fill="url(#chartGrad)" />
      <path d="M0 40 Q5 20 10 30 T20 25 T30 15 T40 35 T50 10 T60 25 T70 5 T80 20 T90 30 T100 15" fill="none" stroke="#00d0ff" strokeWidth="0.8" />
    </svg>
  )
}

export default function Dashboard() {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
      className="max-w-7xl mx-auto px-6 py-10 flex gap-8"
    >
      {/* Sidebar */}
      <aside className="hidden xl:flex flex-col gap-6 w-56 shrink-0">
        <div className="flex flex-col gap-1">
          <h3 className="px-3 text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Navigation</h3>
          {[
            { icon: '⊞', label: 'Overview', active: true },
            { icon: '◎', label: 'Threat Hunter', active: false },
            { icon: '☟', label: 'Identity Vault', active: false },
            { icon: '{}', label: 'System Logs', active: false },
          ].map(n => (
            <button key={n.label} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium w-full ${n.active ? 'bg-primary text-bg-dark font-bold' : 'hover:bg-primary/10 text-slate-300 transition-colors'}`}>
              <span>{n.icon}</span> {n.label}
            </button>
          ))}
        </div>
        <div className="mt-auto p-4 rounded-xl bg-gradient-to-br from-primary/20 to-transparent border border-primary/20">
          <p className="text-xs font-bold text-primary mb-1">SYSTEM STATUS</p>
          <p className="text-sm font-medium mb-3 text-slate-200">All nodes operational</p>
          <div className="w-full bg-white/10 rounded-full h-1.5 mb-1">
            <div className="bg-success h-1.5 rounded-full w-[94%]" />
          </div>
          <p className="text-[10px] text-slate-500 uppercase">94% Capacity · Node V2.4</p>
        </div>
      </aside>

      {/* Main content */}
      <section className="flex-1 flex flex-col gap-6 min-w-0">
        {/* Stats */}
        <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <motion.div
              key={s.label}
              variants={item}
              whileHover={{ y: -2 }}
              className={`glass p-5 rounded-xl border border-white/5 ${s.accent ? 'border-l-4 ' + s.accent : ''}`}
            >
              <div className="flex justify-between items-start mb-2">
                <p className="text-slate-400 text-sm font-medium">{s.label}</p>
                <s.icon size={18} className={s.color} />
              </div>
              <p className="text-2xl font-bold text-slate-100">{s.value}</p>
              <div className={`flex items-center gap-1 mt-2 text-xs font-bold ${s.trendUp ? 'text-success' : 'text-danger'}`}>
                {s.trendUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {s.trend}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Charts row */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Area chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="xl:col-span-2 glass p-6 rounded-xl"
          >
            <div className="flex justify-between items-center mb-5">
              <h3 className="font-bold text-lg">Threat Distribution & Risk Peaks</h3>
              <div className="flex gap-2">
                <span className="bg-primary/10 text-primary text-[10px] px-2 py-1 rounded font-bold uppercase">Live Feed</span>
                <span className="bg-white/5 text-slate-400 text-[10px] px-2 py-1 rounded font-bold uppercase">24 Hours</span>
              </div>
            </div>
            <div className="h-48 relative">
              <MiniChart />
              <div className="absolute bottom-0 left-0 w-full flex justify-between text-[10px] text-slate-500 font-bold border-t border-white/5 pt-2">
                {['00:00','04:00','08:00','12:00','16:00','20:00'].map(t => <span key={t}>{t}</span>)}
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4 mt-6">
              {threatTypes.map(t => (
                <div key={t.label} className="text-center">
                  <p className="text-[10px] font-bold text-slate-500 uppercase mb-2">{t.label}</p>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${t.pct}%` }}
                      transition={{ delay: 0.5, duration: 0.8 }}
                      className={`h-full ${t.color} rounded-full`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Language breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass p-6 rounded-xl"
          >
            <h3 className="font-bold text-lg mb-5">Language Origin</h3>
            <div className="space-y-4">
              {languages.map((l, i) => (
                <div key={l.code} className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-500 w-6">{l.code}</span>
                  <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${l.pct}%` }}
                      transition={{ delay: 0.3 + i * 0.07, duration: 0.7 }}
                      className={`h-full ${l.color} rounded-full`}
                    />
                  </div>
                  <span className="text-xs font-bold text-slate-300 w-8 text-right">{l.pct}%</span>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-white/5">
              <p className="text-sm font-bold mb-3">Top Attacked Regions</p>
              <div className="flex flex-wrap gap-2">
                {['Maharashtra', 'West Bengal', 'Delhi NCR', 'Karnataka'].map(r => (
                  <span key={r} className="px-2.5 py-1 rounded-full bg-primary/5 border border-primary/20 text-xs font-medium text-slate-300">{r}</span>
                ))}
              </div>
              <div className="mt-4 rounded-lg h-24 bg-white/5 relative overflow-hidden flex items-center justify-center">
                <Globe size={48} className="text-primary/30" />
                <div className="absolute top-2 left-2 flex items-center gap-1 text-[10px] font-bold text-primary">
                  <span className="animate-pulse size-1.5 rounded-full bg-primary" />
                  LIVE MONITORING
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Alerts table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass p-6 rounded-xl"
        >
          <div className="flex justify-between items-center mb-5">
            <h3 className="font-bold text-lg">Real-time Security Alerts</h3>
            <button className="text-primary text-sm font-bold hover:underline">View All Logs</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-slate-500 text-xs font-bold uppercase tracking-wider border-b border-white/5">
                  {['Severity', 'Type', 'Source / IP', 'Destination', 'Time', ''].map(h => (
                    <th key={h} className="pb-3 px-2">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {alerts.map((a, i) => (
                  <motion.tr
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 + i * 0.05 }}
                    className="hover:bg-white/5 transition-colors"
                  >
                    <td className="py-4 px-2">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold ${a.color}`}>{a.severity}</span>
                    </td>
                    <td className="py-4 px-2 text-sm font-semibold">{a.type}</td>
                    <td className="py-4 px-2 font-mono text-xs text-slate-400">{a.ip}</td>
                    <td className="py-4 px-2 text-sm text-slate-300">{a.dest}</td>
                    <td className="py-4 px-2 text-xs text-slate-500">{a.time}</td>
                    <td className="py-4 px-2 text-right">
                      <button className="text-primary hover:bg-primary/10 p-1 rounded transition-all">
                        <Info size={15} />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </section>
    </motion.div>
  )
}

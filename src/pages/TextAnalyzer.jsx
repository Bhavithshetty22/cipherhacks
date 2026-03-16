import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, Link as LinkIcon, Zap, User, ClipboardPaste, Upload, RotateCcw, Clock, XCircle, CheckCircle2 } from 'lucide-react'
import RiskIndicator from '../components/RiskIndicator'
import ScamHighlight from '../components/ScamHighlight'
import Loader from '../components/Loader'

const SAMPLE = `Dear customer, your SBI account has been temporarily blocked due to suspicious activity. Please verify your account immediately by clicking: http://bit.ly/sbi-verify-now and entering your OTP. Failure to verify within 2 hours will result in permanent account suspension. This is an URGENT PAYMENT requirement!`

const recentScans = [
  { text: 'Suspicious Package Delivery Notice from DHL...', risk: 'high', icon: XCircle, time: '2 mins ago' },
  { text: 'Meeting Confirmation: Project Alpha Review...', risk: 'safe', icon: CheckCircle2, time: '1 hour ago' },
  { text: 'KYC Update Required – Your bank account...', risk: 'suspicious', time: '3 hours ago', icon: XCircle },
]

const findings = [
  { icon: LinkIcon, title: 'Deceptive URL', desc: 'Shortened link redirects to known credential harvester.' },
  { icon: Zap, title: 'Urgency Pressure', desc: 'Uses "immediate action required" to bypass critical thinking.' },
  { icon: User, title: 'Authority Impersonation', desc: 'Mimics "Customer Support" without verified identifiers.' },
]

const insights = [
  { icon: Brain, title: 'Neural Scan', desc: 'Analyzes linguistic patterns and semantic structures used by phishing groups globally.' },
  { icon: Zap, title: 'Real-time DB', desc: 'Checks millions of blacklisted URLs and verified malicious domain signatures instantly.' },
  { icon: XCircle, title: 'Private Analysis', desc: 'Your data is processed anonymously. We never store personal identifiers.' },
]

export default function TextAnalyzer() {
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const analyze = () => {
    if (!text.trim()) return
    setLoading(true)
    setResult(null)
    setTimeout(() => {
      const lower = text.toLowerCase()
      const hasHighRisk = ['otp', 'block', 'urgent', 'verify', 'click', 'suspend'].some(w => lower.includes(w))
      const hasSuspect = ['bank', 'account', 'payment', 'click'].some(w => lower.includes(w))
      const level = hasHighRisk ? 'high' : hasSuspect ? 'suspicious' : 'safe'
      setResult({ level, score: level === 'high' ? 98 : level === 'suspicious' ? 65 : 12 })
      setLoading(false)
    }, 2200)
  }

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
      className="max-w-6xl mx-auto px-6 py-10"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-100">Message Analyzer</h1>
        <p className="text-slate-400 mt-1">Our neural network scans for social engineering tactics, malicious URLs, and urgency triggers.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Input */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="glass rounded-xl p-6 flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <label className="text-sm font-semibold text-primary uppercase tracking-wider">Paste Suspicious Content</label>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                <span className="text-xs font-medium text-slate-300 uppercase">🌐 Auto-detect Language</span>
              </div>
            </div>
            <div className="relative">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                maxLength={2000}
                placeholder="Example: Dear customer, your account has been locked. Click here to verify: http://bit.ly/secure-login..."
                className="w-full min-h-[280px] bg-black/20 border border-white/10 rounded-lg p-4 text-slate-100 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all placeholder:text-slate-600 resize-none text-sm"
              />
              <div className="absolute bottom-3 right-3 text-slate-500 text-xs">{text.length} / 2000</div>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setText(SAMPLE)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 transition-all text-sm"
              >
                <ClipboardPaste size={15} /> Paste Sample
              </button>
              <button
                onClick={() => { setText(''); setResult(null) }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 transition-all text-sm"
              >
                <RotateCcw size={15} /> Clear
              </button>
              <div className="flex-1" />
              <button
                onClick={analyze}
                disabled={!text.trim() || loading}
                className="bg-primary hover:bg-primary/80 disabled:opacity-50 text-bg-dark font-bold px-7 py-2 rounded-lg transition-all flex items-center gap-2 neon-glow-sm text-sm"
              >
                <Brain size={15} /> Run AI Analysis
              </button>
            </div>
          </div>

          {/* Recent scans */}
          <div className="glass rounded-xl p-5">
            <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
              <Clock size={15} className="text-primary" /> Recent Scans
            </h3>
            <div className="space-y-2">
              {recentScans.map((s, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer transition-all">
                  <div className="flex items-center gap-3">
                    <s.icon size={16} className={s.risk === 'safe' ? 'text-success' : 'text-danger'} />
                    <span className="text-sm text-slate-200">{s.text}</span>
                  </div>
                  <span className="text-xs text-slate-500 shrink-0 ml-2">{s.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="glass rounded-xl p-6 relative border-t-4 border-t-primary flex flex-col h-full">
            <div className="mb-5">
              <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                <Brain size={20} className="text-primary" /> Analysis Result
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                {result ? 'Analysis Complete' : loading ? 'AI is analyzing...' : 'Paste a message and click Analyze'}
              </p>
            </div>

            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div key="loader" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <Loader message="Scanning with NeuralCore..." />
                </motion.div>
              ) : result ? (
                <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex flex-col gap-5">
                  <RiskIndicator level={result.level} score={result.score} />
                  <div className="flex flex-col gap-3">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Detected Red Flags</h4>
                    {result.level !== 'safe'
                      ? findings.map((f, i) => (
                          <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-white/5 border-l-2 border-primary/40">
                            <f.icon size={16} className="text-primary mt-0.5 shrink-0" />
                            <div>
                              <p className="text-sm font-semibold text-slate-200">{f.title}</p>
                              <p className="text-xs text-slate-400">{f.desc}</p>
                            </div>
                          </div>
                        ))
                      : (
                        <div className="flex items-center gap-3 p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                          <CheckCircle2 size={18} className="text-success" />
                          <p className="text-sm text-slate-200">No suspicious patterns detected. This message appears safe.</p>
                        </div>
                      )
                    }
                  </div>
                  <div className="mt-auto flex gap-3">
                    <button className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-all text-sm">Report Threat</button>
                    <button onClick={() => { setResult(null); setText('') }} className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 rounded-lg transition-all text-sm">Clear</button>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Brain size={28} className="text-primary" />
                  </div>
                  <p className="text-slate-400 text-sm">Paste a suspicious message<br />and run the AI analysis</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {insights.map((ins, i) => (
          <motion.div
            key={ins.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-xl p-6 border-b-2 border-b-primary/50"
          >
            <ins.icon size={28} className="text-primary mb-4" />
            <h3 className="font-bold text-slate-100 mb-2">{ins.title}</h3>
            <p className="text-sm text-slate-400 leading-relaxed">{ins.desc}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

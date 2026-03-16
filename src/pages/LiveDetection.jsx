import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldX, Brain, X, Phone, PhoneOff, Flag } from 'lucide-react'

const callerMsgs = [
  {
    role: 'caller',
    time: '[00:05]',
    text: 'Hello? This is Officer Barnes from the Federal Taxation Department. We\'ve detected an unauthorized discrepancy in your recent filings.',
    scam: ['Federal Taxation Department', 'unauthorized discrepancy'],
  },
  {
    role: 'user',
    time: '[00:18]',
    text: 'Wait, which bank are you referring to? I haven\'t received any mail about this.',
    scam: [],
  },
  {
    role: 'caller',
    time: '[00:45]',
    text: 'To prevent an immediate arrest warrant, we need you to confirm your Social Security Number and pay via gift cards.',
    scam: ['arrest warrant', 'Social Security Number', 'gift cards'],
    badge: 'SCAM TRIGGER',
  },
]

const riskFactors = [
  { label: 'Social Security Request', level: 'high' },
  { label: 'Arrest Threats', level: 'high' },
  { label: 'Gift Card Payment', level: 'high' },
  { label: 'IRS Impersonation', level: 'info' },
  { label: 'False Urgency', level: 'info' },
]

function HighlightText({ text, scam }) {
  if (!scam || scam.length === 0) return <p className="text-slate-200 text-sm">{text}</p>
  let result = text
  const parts = []
  let remaining = text
  scam.forEach(phrase => {
    const idx = remaining.toLowerCase().indexOf(phrase.toLowerCase())
    if (idx !== -1) {
      parts.push(remaining.slice(0, idx))
      parts.push(<span key={phrase} className="bg-danger/20 text-danger px-1 rounded font-bold border border-danger/30">{remaining.slice(idx, idx + phrase.length)}</span>)
      remaining = remaining.slice(idx + phrase.length)
    }
  })
  parts.push(remaining)
  return <p className="text-slate-200 text-sm">{parts}</p>
}

export default function LiveDetection() {
  const [alertDismissed, setAlertDismissed] = useState(false)

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
      className="max-w-6xl mx-auto px-4 sm:px-6 py-10"
    >
      {/* Warning Banner */}
      <motion.div
        animate={{ boxShadow: ['0 0 0 0 rgba(255,77,77,0.5)', '0 0 0 15px rgba(255,77,77,0)', '0 0 0 0 rgba(255,77,77,0)'] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="bg-danger/10 border border-danger/30 rounded-xl p-4 flex items-center gap-4 mb-8"
      >
        <div className="bg-danger p-2 rounded-lg shrink-0">
          <ShieldX size={20} className="text-white" />
        </div>
        <div className="flex-1">
          <p className="font-bold text-danger text-sm uppercase tracking-wider">High Risk Scam Detected</p>
          <p className="text-slate-300 text-xs mt-0.5">Phishing attempt identified via neural semantic analysis.</p>
        </div>
        <button className="bg-danger text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-danger/90 transition-colors flex items-center gap-2">
          <PhoneOff size={14} /> Terminate Call
        </button>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Transcript */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Status */}
          <div className="glass rounded-xl p-5 border border-white/5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="size-2 bg-success rounded-full animate-pulse" />
                <h3 className="font-semibold text-lg">Live Monitoring Active</h3>
              </div>
              <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded">V4.2 NEURAL ENGINE</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-1.5 mb-2 overflow-hidden">
              <motion.div animate={{ width: ['60%', '85%', '72%', '90%', '78%'] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="bg-primary h-1.5 rounded-full" />
            </div>
            <div className="flex justify-between text-xs text-slate-400">
              <span>Confidence Score: 98.4%</span>
              <span>Latency: 12ms</span>
            </div>
          </div>

          {/* Transcript feed */}
          <div className="glass rounded-xl border border-white/5 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/5">
              <span className="text-sm font-semibold flex items-center gap-2">
                <span className="text-primary">🎙</span> Real-time Transcription
              </span>
              <span className="text-xs text-slate-400 font-mono">ID: #CALL-8829-X</span>
            </div>
            <div className="flex-1 p-6 space-y-6">
              {callerMsgs.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.2 }}
                  className={`flex items-start gap-4 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`size-10 rounded-full flex items-center justify-center shrink-0 border ${m.role === 'user' ? 'bg-primary/20 border-primary/40 text-primary' : 'bg-surface border-surface-light text-slate-400'}`}>
                    <span className="text-sm">{m.role === 'user' ? '👤' : '📞'}</span>
                  </div>
                  <div className={`space-y-1 max-w-[78%] ${m.role === 'user' ? 'text-right' : ''}`}>
                    <p className={`text-[11px] font-bold uppercase tracking-tighter ${m.role === 'user' ? 'text-primary' : 'text-slate-400'}`}>
                      {m.role === 'user' ? 'You (Protected)' : 'Unknown Caller (High Spam Risk)'}
                    </p>
                    <div className={`relative p-4 rounded-xl border-l-4 ${m.role === 'caller' ? 'bg-surface-light border-danger rounded-r-xl rounded-bl-xl' : 'bg-primary/10 border-primary rounded-l-xl rounded-br-xl'}`}>
                      {m.badge && (
                        <div className="absolute -top-3 -right-2 bg-danger text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow">{m.badge}</div>
                      )}
                      <HighlightText text={m.text} scam={m.scam} />
                    </div>
                  </div>
                </motion.div>
              ))}
              {/* System note */}
              <div className="flex justify-center">
                <motion.div animate={{ opacity: [0.6, 1, 0.6] }} transition={{ duration: 2, repeat: Infinity }}
                  className="bg-bg-dark/50 border border-white/5 px-4 py-2 rounded-full flex items-center gap-2">
                  <Brain size={12} className="text-primary" />
                  <p className="text-[10px] font-bold text-primary uppercase">System: Urgency & Payment Method Mismatch Detected</p>
                </motion.div>
              </div>
            </div>
            <div className="p-4 bg-white/5 flex gap-3">
              <button className="flex-1 bg-surface hover:bg-surface-light py-2.5 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                <Flag size={14} /> Report False Positive
              </button>
              <button className="flex-1 bg-primary text-bg-dark hover:opacity-90 py-2.5 rounded-lg text-sm font-bold transition-colors flex items-center justify-center gap-2">
                <PhoneOff size={14} /> End & Block
              </button>
            </div>
          </div>
        </div>

        {/* Right: Analysis */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Caller profile */}
          <div className="glass rounded-xl p-6 border border-white/5">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Caller Identity Analysis</h3>
            <div className="flex flex-col items-center mb-5">
              <div className="size-20 bg-bg-dark rounded-full mb-3 flex items-center justify-center border-2 border-danger">
                <span className="text-3xl">🚫</span>
              </div>
              <h4 className="text-xl font-bold">VOIP Number</h4>
              <p className="text-slate-400 text-sm">+1 (555) 012-4921</p>
              <div className="mt-2 px-3 py-1 bg-danger/10 text-danger text-[10px] font-black rounded-full border border-danger/20">UNVERIFIED SOURCE</div>
            </div>
            <div className="space-y-3 text-sm">
              {[['Location', 'Unknown (Masked)'], ['Carrier', 'Skype/Internet'], ['Database Matches', '14 Reports']].map(([k, v]) => (
                <div key={k} className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-slate-400">{k}</span>
                  <span className={`font-medium ${k === 'Database Matches' ? 'text-danger font-bold' : 'text-slate-200'}`}>{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Risk factors */}
          <div className="glass rounded-xl p-6 border border-white/5">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Risk Factors Identified</h3>
            <div className="flex flex-wrap gap-2">
              {riskFactors.map((r) => (
                <span key={r.label} className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 ${r.level === 'high' ? 'bg-danger/20 text-danger' : 'bg-primary/10 text-primary'}`}>
                  {r.level === 'high' ? '🚨' : 'ℹ️'} {r.label}
                </span>
              ))}
            </div>
          </div>

          {/* AI Recommendation */}
          <div className="glass p-6 rounded-xl border border-primary/20 bg-primary/5">
            <div className="flex items-center gap-2 mb-3">
              <Brain size={18} className="text-primary" />
              <h3 className="font-bold text-primary">AI Recommendation</h3>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              This call matches <span className="text-white font-bold">99%</span> of known government impersonation scam patterns. Do not provide any personal information. We recommend <span className="text-primary font-bold underline cursor-pointer">terminating</span> immediately.
            </p>
            <div className="p-3 bg-surface rounded-lg">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-slate-300">Automatic Protection</span>
                <div className="w-8 h-4 bg-primary rounded-full relative">
                  <div className="size-3 bg-white rounded-full absolute right-0.5 top-0.5" />
                </div>
              </div>
              <p className="text-[10px] text-slate-500 italic">Call will be force-ended in 30s if threat escalates.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Alert Popup */}
      <AnimatePresence>
        {!alertDismissed && (
          <motion.div
            initial={{ opacity: 0, x: 60, y: 60 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 60 }}
            transition={{ delay: 1, type: 'spring', stiffness: 200 }}
            className="fixed bottom-6 right-6 w-80 bg-bg-navy border-2 border-danger rounded-2xl shadow-2xl overflow-hidden z-50"
          >
            <div className="bg-danger p-3 flex items-center justify-between">
              <div className="flex items-center gap-2 text-white font-bold text-sm">
                <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 0.8, repeat: Infinity }}>⚠️</motion.span>
                ALERT DETECTED
              </div>
              <button onClick={() => setAlertDismissed(true)} className="text-white/80 hover:text-white">
                <X size={16} />
              </button>
            </div>
            <div className="p-4 space-y-3">
              <p className="text-sm text-slate-200">The caller just asked for <span className="text-danger font-bold">"Social Security Number"</span>. This is a critical security breach.</p>
              <div className="flex gap-2">
                <button className="flex-1 py-2 bg-danger text-white rounded-lg text-xs font-bold hover:brightness-110">End Call</button>
                <button onClick={() => setAlertDismissed(true)} className="flex-1 py-2 bg-surface-light text-white rounded-lg text-xs font-bold hover:bg-white/10">Ignore</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

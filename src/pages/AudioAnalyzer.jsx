import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mic, ShieldX, Mic2, AlertTriangle, CreditCard, CheckCircle, Flag } from 'lucide-react'
import FileUpload from '../components/FileUpload'
import AudioPlayer from '../components/AudioPlayer'
import ScamHighlight from '../components/ScamHighlight'
import RiskIndicator from '../components/RiskIndicator'
import Loader from '../components/Loader'

const transcript = [
  { time: '[00:05]', text: 'Hello? This is Officer Barnes from the Federal Taxation Department. We\'ve detected an unauthorized discrepancy in your recent filings.' },
  { time: '[00:18]', text: 'To avoid immediate legal action, you must verify your social security number and confirm a payment via untouchable credit tokens.' },
  { time: '[00:45]', text: 'Please do not disconnect the call or we will be forced to dispatch local authorities to your registered address.' },
]

const threats = [
  { icon: Mic2, color: 'text-danger', label: 'Synthetic Voice (92%)', desc: 'Acoustic artifacts suggest AI-cloned speech patterns.' },
  { icon: AlertTriangle, color: 'text-danger', label: 'Urgency Manipulation', desc: 'Detected high-pressure language used to induce panic.' },
  { icon: CreditCard, color: 'text-warning', label: 'Suspicious Payment Request', desc: 'Request for non-standard payment methods detected.' },
]

const recentAudio = [
  { name: 'Family_Call.mp3', risk: 'Safe', color: 'text-success', dot: 'bg-success' },
  { name: 'Unknown_Bank.wav', risk: 'Scam', color: 'text-danger', dot: 'bg-danger' },
  { name: 'Lottery_Win.mp3', risk: 'Suspicious', color: 'text-warning', dot: 'bg-warning' },
]

export default function AudioAnalyzer() {
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [analyzed, setAnalyzed] = useState(false)

  const handleAnalyze = () => {
    if (!file) return
    setLoading(true)
    setAnalyzed(false)
    setTimeout(() => { setLoading(false); setAnalyzed(true) }, 2800)
  }

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
      className="max-w-6xl mx-auto px-6 py-10"
    >
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-primary text-sm font-semibold uppercase tracking-wider mb-2">
          <ShieldX size={14} /> Enterprise Security Hub
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight">Audio Scam Analyzer</h1>
        <p className="text-slate-400 text-lg mt-2 max-w-2xl">
          Detect AI-generated deepfakes, voice clones, and psychological manipulation in real-time audio recordings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <FileUpload onFile={setFile} />

          {file && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end">
              <button
                onClick={handleAnalyze}
                disabled={loading}
                className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-bg-dark font-bold px-8 py-3 rounded-xl transition-all neon-glow text-sm disabled:opacity-60"
              >
                <Mic size={16} /> Analyze Audio
              </button>
            </motion.div>
          )}

          {/* Audio player always visible if file present */}
          {file && (
            <AudioPlayer filename={file.name} duration="03:12" isAnimating={loading || analyzed} />
          )}

          {/* Transcript */}
          <AnimatePresence>
            {loading && (
              <motion.div key="loader" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Loader message="Transcribing & analyzing audio patterns..." />
              </motion.div>
            )}
            {analyzed && !loading && (
              <motion.div
                key="transcript"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-light rounded-xl p-6"
              >
                <h3 className="text-slate-100 font-bold mb-4 flex items-center gap-2">
                  <Mic2 size={16} className="text-primary" /> AI Transcription & Analysis
                </h3>
                <div className="space-y-4">
                  {transcript.map((t, i) => (
                    <div key={i}>
                      <span className="text-slate-500 text-xs font-mono mr-2">{t.time}</span>
                      <ScamHighlight text={t.text} />
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Threat Assessment */}
          <div className="glass-light rounded-xl p-6">
            <h3 className="text-slate-100 font-bold mb-5">Threat Assessment</h3>
            <AnimatePresence mode="wait">
              {analyzed ? (
                <motion.div key="assessed" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col gap-5">
                  <RiskIndicator level="high" score={85} size="lg" />
                  <div className="space-y-3">
                    {threats.map((t, i) => (
                      <motion.div
                        key={t.label}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-3 p-3 rounded-lg bg-white/5 border border-white/5"
                      >
                        <t.icon size={16} className={`${t.color} mt-0.5 shrink-0`} />
                        <div>
                          <p className="text-sm font-semibold text-slate-100">{t.label}</p>
                          <p className="text-xs text-slate-400">{t.desc}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <button className="w-full py-3 bg-red-500/20 text-red-400 border border-red-500/40 rounded-xl font-bold hover:bg-red-500/30 transition-all">
                    Report Fraud to Authorities
                  </button>
                </motion.div>
              ) : (
                <motion.div key="empty" className="flex flex-col items-center py-10 text-center text-slate-500">
                  <Mic size={36} className="text-primary/30 mb-3" />
                  <p className="text-sm">{loading ? 'Analyzing audio...' : 'Upload an audio file to begin analysis'}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Recent scans */}
          <div className="glass-light rounded-xl p-5">
            <h3 className="text-sm font-bold text-slate-300 mb-4 flex items-center gap-2">
              <Flag size={14} className="text-primary" /> Recent Scans
            </h3>
            <div className="space-y-2">
              {recentAudio.map((r, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`size-2 rounded-full ${r.dot}`} />
                    <span className="text-slate-200 text-sm">{r.name}</span>
                  </div>
                  <span className={`font-bold text-sm ${r.color}`}>{r.risk}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

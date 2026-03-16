import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Zap, MessageSquare, Mic, Globe, BarChart3, ShieldCheck, TrendingUp, CheckCircle, Plus } from 'lucide-react'

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
const item = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } }

const features = [
  { icon: MessageSquare, title: 'Text Analysis', desc: 'Instant scanning of SMS, emails, and chat messages for phishing links and social engineering tactics.', color: 'text-primary', bg: 'bg-primary/10' },
  { icon: Mic, title: 'Audio Scanning', desc: 'AI-driven deepfake and voice phishing detection for phone calls and recorded voice notes.', color: 'text-purple-400', bg: 'bg-purple-500/10' },
  { icon: Globe, title: 'Multi-language', desc: 'Seamless protection across 100+ regional Indian and global languages using proprietary NLP models.', color: 'text-success', bg: 'bg-green-500/10' },
  { icon: BarChart3, title: 'Risk Dashboard', desc: 'Centralized hub to monitor threats, visualize attack trends, and manage security settings.', color: 'text-warning', bg: 'bg-yellow-500/10' },
]

const stats = [
  { value: '2.5M+', label: 'Threats Blocked', trend: '+15% MoM', icon: ShieldCheck },
  { value: '99.9%', label: 'Accuracy Rate', trend: 'Industry Leading', icon: CheckCircle },
  { value: '100+', label: 'Languages', trend: '+5 weekly', icon: Globe },
]

export default function Home() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      {/* Hero */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 hero-gradient pointer-events-none" />
        <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left copy */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="relative z-10 flex flex-col gap-8"
          >
            <motion.div variants={item}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest w-fit"
            >
              <Zap size={12} /> Next-Gen AI Protection
            </motion.div>

            <motion.h1 variants={item} className="text-5xl lg:text-7xl font-black leading-[1.08] tracking-tight">
              Protect Yourself<br />from Phishing Scams{' '}
              <span className="text-primary text-glow">in Any Language</span>
            </motion.h1>

            <motion.p variants={item} className="text-lg text-slate-400 max-w-xl leading-relaxed">
              Our AI-powered shield detects fraudulent messages and malicious audio in real-time, keeping your digital identity secure across 100+ languages using neural linguistics.
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap gap-4">
              <Link
                to="/text-analyzer"
                className="flex items-center gap-2 bg-primary text-bg-dark px-7 py-3.5 rounded-xl font-bold text-base hover:scale-[1.02] active:scale-95 transition-all neon-glow"
              >
                <MessageSquare size={18} /> Analyze Message
              </Link>
              <Link
                to="/audio-analyzer"
                className="flex items-center gap-2 glass text-white px-7 py-3.5 rounded-xl font-bold text-base hover:bg-white/5 transition-all border border-white/10"
              >
                <Mic size={18} /> Upload Audio
              </Link>
            </motion.div>
          </motion.div>

          {/* Right shield visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:flex justify-center"
          >
            <div className="relative glass rounded-2xl p-10 border border-primary/20 shadow-2xl w-full aspect-square flex flex-col items-center justify-center overflow-hidden">
              <div className="absolute inset-0 opacity-10 pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(#00d0ff 1px, transparent 1px)', backgroundSize: '24px 24px' }}
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute w-80 h-80 rounded-full border border-primary/10"
              />
              <div className="relative w-56 h-56 border border-primary/30 rounded-full flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-40 h-40 border border-primary/40 rounded-full flex items-center justify-center"
                >
                  <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center">
                    <ShieldCheck size={52} className="text-primary" />
                  </div>
                </motion.div>
              </div>
              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute bottom-10 left-8 glass p-3 rounded-lg border border-primary/30 flex items-center gap-2"
              >
                <div className="size-2 rounded-full bg-success" />
                <span className="text-xs font-bold">Scanning Incoming Call...</span>
              </motion.div>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                className="absolute top-16 right-6 glass p-3 rounded-lg border border-danger/30 flex items-center gap-2"
              >
                <span className="text-danger text-xs">⚠</span>
                <span className="text-xs font-bold text-red-400">Threat Detected</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-24 bg-bg-navy/30">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold mb-3">Advanced Protection Features</h2>
            <div className="h-1 w-16 bg-primary rounded-full" />
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map((f) => (
              <motion.div
                key={f.title}
                variants={item}
                whileHover={{ y: -4, borderColor: 'rgba(0,208,255,0.5)' }}
                className="glass p-7 rounded-2xl border border-white/5 flex flex-col gap-4 cursor-default group"
              >
                <div className={`size-12 rounded-xl ${f.bg} flex items-center justify-center ${f.color} group-hover:scale-110 transition-transform`}>
                  <f.icon size={22} />
                </div>
                <h3 className="text-lg font-bold">{f.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto"
          >
            {stats.map((s) => (
              <motion.div
                key={s.label}
                variants={item}
                className="glass p-8 rounded-2xl border border-white/5 text-center"
              >
                <div className="text-4xl font-black text-primary mb-2 text-glow">{s.value}</div>
                <div className="text-sm text-slate-400 font-medium uppercase tracking-widest">{s.label}</div>
                <div className="mt-3 text-xs font-bold text-success flex items-center justify-center gap-1">
                  <TrendingUp size={12} /> {s.trend}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto glass p-12 rounded-3xl border border-primary/20 text-center relative overflow-hidden neon-glow"
        >
          <div className="absolute top-0 right-0 w-72 h-72 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="relative z-10">
            <h2 className="text-4xl font-black mb-5">Ready to secure your communications?</h2>
            <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto">
              Join thousands of users who trust PhishingShield to neutralize sophisticated AI-driven phishing threats in vernacular languages.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/text-analyzer" className="bg-primary text-bg-dark px-10 py-4 rounded-xl font-bold text-lg hover:brightness-110 transition-all neon-glow">
                Get Started Now
              </Link>
              <Link to="/dashboard" className="glass px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/5 transition-all">
                View Dashboard
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </motion.div>
  )
}

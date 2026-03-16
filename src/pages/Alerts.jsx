import { motion } from 'framer-motion'
import { ShieldX, ShieldCheck, AlertTriangle, CreditCard, CheckCircle } from 'lucide-react'

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } }

const scamTypes = [
  { emoji: '📱', title: 'OTP Scams', desc: 'Scammers trick you into sharing One-Time Passwords to gain access to your accounts or authorize payments.', btn: 'Review Tactics' },
  { emoji: '📞', title: 'Fake Bank Calls', desc: 'Fraudsters impersonate bank officials using urgency and fear to manipulate you into transferring funds.', btn: 'Listen to Samples' },
  { emoji: '💳', title: 'Payment Fraud', desc: 'Unauthorized transactions or fake payment links designed to steal credit card details and digital wallet keys.', btn: 'Safety Checklists' },
]

const patterns = [
  { num: '01', title: 'Extreme Urgency', desc: 'Scammers create panic ("Account is locked!", "Immediate action required!") to stop you from thinking clearly.' },
  { num: '02', title: 'Request for Secrets', desc: 'Legitimate banks will never ask for your PIN, OTP, or full password over the phone.' },
  { num: '03', title: 'Impersonation', desc: 'They use spoofing technology to make their caller ID look exactly like your bank\'s official number.' },
  { num: '04', title: 'Reward Luring', desc: 'Messages about winning a lottery or cashback to get you to click malicious links.' },
]

const safety = [
  { title: 'Enable 2FA Everywhere', desc: 'Use authenticator apps instead of SMS for Two-Factor Authentication whenever possible.' },
  { title: 'Verify Separately', desc: 'If you get a suspicious call, hang up and dial the official number on the back of your card.' },
  { title: 'Report Scams Fast', desc: 'Reporting attempts helps the community and allows us to block fraudulent accounts faster.' },
]

const recentAlerts = [
  { msg: 'Your KYC is incomplete. Update now to avoid suspension: bit.ly/kyc-hdfc', risk: 'high', lang: 'Hindi', time: '4 min ago' },
  { msg: 'Congratulations! You won ₹50,000 in SBI Lucky Draw. Click to claim...', risk: 'high', lang: 'English', time: '12 min ago' },
  { msg: 'Meeting scheduled for tomorrow at 10 AM. Please confirm attendance.', risk: 'safe', lang: 'English', time: '1 hr ago' },
  { msg: 'Apka account band ho jayega. Abhi verify karein: sbi-verify.xyz', risk: 'high', lang: 'Hindi', time: '2 hr ago' },
  { msg: 'आपके खाते में संदिग्ध गतिविधि देखी गई है। तुरंत कार्रवाई करें।', risk: 'suspicious', lang: 'Hindi', time: '3 hr ago' },
]

function RiskBadge({ risk }) {
  const map = { high: 'bg-danger/10 text-danger border-danger/30', suspicious: 'bg-warning/10 text-warning border-yellow-500/30', safe: 'bg-success/10 text-success border-green-500/30' }
  return <span className={`text-xs font-bold px-2 py-1 rounded-full border ${map[risk]}`}>{risk.toUpperCase()}</span>
}

export default function Alerts() {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <div className="max-w-7xl mx-auto flex">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col gap-6 w-56 p-6 border-r border-white/5 shrink-0 min-h-screen">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center">
              <ShieldCheck size={18} className="text-primary" />
            </div>
            <div>
              <h1 className="text-sm font-bold">Cyber Guard</h1>
              <p className="text-slate-500 text-xs">Security Expert</p>
            </div>
          </div>
          <nav className="flex flex-col gap-1">
            {[['⊞','Dashboard',false],['⚠','Live Alerts',false],['🎓','Learning Hub',true],['🛡','Identity Protection',false]].map(([icon, label, active]) => (
              <button key={label} className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm w-full ${active ? 'bg-primary text-bg-dark font-bold' : 'hover:bg-primary/5 text-slate-300 transition-colors'}`}>
                <span>{icon}</span> {label}
              </button>
            ))}
          </nav>
        </aside>

        <section className="flex-1 p-6 lg:p-10 space-y-12">
          {/* Header */}
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-3">Educational Hub</span>
            <h2 className="text-4xl font-black tracking-tight mb-3">Stay Protected</h2>
            <p className="text-slate-400 max-w-2xl text-lg">Knowledge is your first line of defense. Learn to identify and neutralize the most common cyber threats.</p>
          </div>

          {/* Scam types */}
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {scamTypes.map((s) => (
              <motion.div key={s.title} variants={item} whileHover={{ y: -4 }}
                className="group glass p-6 rounded-2xl border border-white/5 hover:border-primary/40 transition-all flex flex-col gap-4">
                <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl">{s.emoji}</div>
                <h3 className="text-xl font-bold">{s.title}</h3>
                <p className="text-slate-400 text-sm flex-1">{s.desc}</p>
                <button className="w-full py-2 rounded-lg bg-primary/10 text-primary text-sm font-bold group-hover:bg-primary group-hover:text-bg-dark transition-colors">{s.btn}</button>
              </motion.div>
            ))}
          </motion.div>

          {/* Patterns + Safety */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <h3 className="text-2xl font-bold mb-5 flex items-center gap-2"><AlertTriangle size={20} className="text-primary" /> Common Scam Patterns</h3>
              <div className="space-y-4">
                {patterns.map((p) => (
                  <motion.div key={p.num} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                    className="flex gap-4 p-4 rounded-xl glass border border-white/5">
                    <div className="shrink-0 text-primary font-black text-lg">{p.num}.</div>
                    <div>
                      <h4 className="font-bold text-slate-100">{p.title}</h4>
                      <p className="text-sm text-slate-400 mt-1">{p.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-5 flex items-center gap-2"><CheckCircle size={20} className="text-primary" /> How to Stay Safe</h3>
              <div className="glass p-7 rounded-2xl border border-primary/20">
                <ul className="space-y-6">
                  {safety.map((s, i) => (
                    <motion.li key={s.title} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-4">
                      <CheckCircle size={18} className="text-primary mt-1 shrink-0" />
                      <div>
                        <p className="font-bold text-slate-100">{s.title}</p>
                        <p className="text-sm text-slate-400 mt-0.5">{s.desc}</p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Recent alerts */}
          <div>
            <h3 className="text-2xl font-bold mb-5 flex items-center gap-2"><ShieldX size={20} className="text-danger" /> Recent Scam Detections</h3>
            <div className="space-y-3">
              {recentAlerts.map((a, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                  className="glass rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-3 border border-white/5 hover:border-white/10 transition-all">
                  <p className="text-sm text-slate-200 flex-1 truncate">{a.msg}</p>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs text-slate-500">{a.lang}</span>
                    <RiskBadge risk={a.risk} />
                    <span className="text-xs text-slate-500">{a.time}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="glass rounded-2xl p-8 border border-primary/20 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-2">Think you've been targeted?</h3>
              <p className="text-slate-400">Our security team is available 24/7 to review suspicious activities and secure your account immediately.</p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button className="bg-primary text-bg-dark px-6 py-3 rounded-xl font-bold hover:brightness-110 transition-all flex items-center gap-2 neon-glow-sm text-sm">🆘 Report Incident</button>
              <button className="glass px-6 py-3 rounded-xl font-bold hover:bg-white/5 transition-all text-sm">Talk to Support</button>
            </div>
          </motion.div>
        </section>
      </div>
    </motion.div>
  )
}

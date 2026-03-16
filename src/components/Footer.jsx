import { Link } from 'react-router-dom'
import { ShieldCheck, Github, Twitter, Lock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-bg-dark/80 backdrop-blur-sm mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-primary rounded-md text-bg-dark">
              <ShieldCheck size={16} strokeWidth={2.5} />
            </div>
            <span className="text-base font-bold">
              Phishing<span className="text-primary">Shield</span>
            </span>
          </div>

          {/* Center links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-500">
            {['Privacy Policy', 'Terms of Service', 'Security Audit', 'Status'].map((item) => (
              <a key={item} href="#" className="hover:text-primary transition-colors">
                {item}
              </a>
            ))}
          </div>

          {/* Right */}
          <div className="flex items-center gap-4 text-slate-600">
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <Lock size={12} />
              <span>256-bit AES Encrypted</span>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-600">
          <span>© 2026 PhishingShield AI Inc. All rights reserved.</span>
          <span className="text-primary/60">NeuralCore Engine v4.2 · 100+ Languages</span>
        </div>
      </div>
    </footer>
  )
}

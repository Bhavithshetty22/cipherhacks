import { motion } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'

export default function Loader({ message = 'Analyzing with AI...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-16">
      {/* Pulsing shield rings */}
      <div className="relative">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute inset-0 rounded-full border border-primary/30"
            animate={{ scale: [1, 2, 2], opacity: [0.6, 0, 0] }}
            transition={{ duration: 2, delay: i * 0.5, repeat: Infinity, ease: 'easeOut' }}
          />
        ))}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="size-16 rounded-full border-2 border-transparent border-t-primary border-r-primary/40"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <ShieldCheck size={24} className="text-primary" />
        </div>
      </div>

      {/* Waveform loader */}
      <div className="flex items-end gap-1 h-8">
        {[0.4, 0.7, 1, 0.7, 0.4, 0.7, 1, 0.5, 0.8, 0.3].map((h, i) => (
          <motion.div
            key={i}
            className="w-1.5 bg-primary/70 rounded-full"
            animate={{ scaleY: [h, 1, h] }}
            transition={{
              duration: 0.8,
              delay: i * 0.08,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ height: '100%', transformOrigin: 'bottom' }}
          />
        ))}
      </div>

      <div className="text-center">
        <p className="text-primary font-semibold text-sm">{message}</p>
        <p className="text-slate-500 text-xs mt-1">NeuralCore Engine v4.2 · Scanning 100+ languages</p>
      </div>
    </div>
  )
}

import { motion } from 'framer-motion'
import { ShieldCheck, AlertTriangle, ShieldX } from 'lucide-react'

const levels = {
  safe: {
    label: 'SAFE',
    color: 'text-green-400',
    bg: 'bg-green-500/10',
    border: 'border-green-500/30',
    bar: 'bg-green-500',
    icon: ShieldCheck,
    glow: 'shadow-[0_0_20px_rgba(0,230,118,0.25)]',
  },
  suspicious: {
    label: 'SUSPICIOUS',
    color: 'text-warning',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/30',
    bar: 'bg-warning',
    icon: AlertTriangle,
    glow: 'shadow-[0_0_20px_rgba(255,204,0,0.25)]',
  },
  high: {
    label: 'HIGH RISK',
    color: 'text-danger',
    bg: 'bg-red-500/10',
    border: 'border-red-500/30',
    bar: 'bg-danger',
    icon: ShieldX,
    glow: 'shadow-[0_0_20px_rgba(255,77,77,0.25)]',
  },
}

export default function RiskIndicator({ level = 'safe', score = 0, size = 'md' }) {
  const config = levels[level] || levels.safe
  const Icon = config.icon
  const isLarge = size === 'lg'

  return (
    <div className={`flex flex-col items-center gap-3 p-${isLarge ? '8' : '6'} rounded-2xl ${config.bg} border ${config.border} ${config.glow}`}>
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className={`${isLarge ? 'size-20' : 'size-14'} rounded-full ${config.bg} border ${config.border} flex items-center justify-center`}
      >
        <Icon size={isLarge ? 40 : 28} className={config.color} />
      </motion.div>

      <div className="text-center">
        <motion.h3
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className={`${isLarge ? 'text-3xl' : 'text-xl'} font-black ${config.color} tracking-wider`}
        >
          {config.label}
        </motion.h3>
        {score > 0 && (
          <p className="text-slate-400 text-xs mt-1 font-medium uppercase tracking-wide">
            {level === 'safe' ? 'No threats detected' : 'Phishing attempt detected'}
          </p>
        )}
      </div>

      {score > 0 && (
        <div className="w-full">
          <div className="flex justify-between items-end mb-1.5">
            <span className="text-xs text-slate-400 font-medium">Confidence</span>
            <span className={`text-lg font-bold ${config.color}`}>{score}%</span>
          </div>
          <div className="h-2.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${score}%` }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
              className={`h-full ${config.bar} rounded-full shimmer`}
            />
          </div>
        </div>
      )}
    </div>
  )
}

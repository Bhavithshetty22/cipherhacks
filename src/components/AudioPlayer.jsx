import { motion } from 'framer-motion'

const HEIGHTS = [20,40,60,30,80,50,90,40,70,30,50,20,60,85,45,75,25,55,95,35,65,40,80,50,90,40,70,30,50,20]

export default function AudioPlayer({ filename = 'audio_file.wav', duration = '00:00', isAnimating = false }) {
  return (
    <div className="glass-light rounded-xl p-5 border border-white/5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="size-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
            <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
          <span className="text-slate-100 font-medium text-sm">{filename}</span>
        </div>
        <span className="text-slate-400 text-xs font-mono">{duration}</span>
      </div>

      {/* Waveform */}
      <div className={`h-16 flex items-end gap-[2px] px-2 overflow-hidden bg-bg-dark/50 rounded-lg py-2 ${isAnimating ? 'waveform-animate' : ''}`}>
        {HEIGHTS.map((h, i) => (
          <div
            key={i}
            className="waveform-bar opacity-80"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>

      {/* Progress bar */}
      <div className="mt-3 h-1 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: isAnimating ? '65%' : '0%' }}
          transition={{ duration: 2, ease: 'linear' }}
          className="h-full bg-primary rounded-full"
        />
      </div>
    </div>
  )
}

import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, Music, X, CheckCircle } from 'lucide-react'

export default function FileUpload({ onFile, accept = 'audio/*', label = 'Upload Audio File' }) {
  const [dragOver, setDragOver] = useState(false)
  const [file, setFile] = useState(null)
  const inputRef = useRef()

  const handleFile = (f) => {
    if (!f) return
    setFile(f)
    onFile && onFile(f)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const f = e.dataTransfer.files[0]
    if (f) handleFile(f)
  }

  const handleChange = (e) => {
    const f = e.target.files[0]
    if (f) handleFile(f)
  }

  const removeFile = () => {
    setFile(null)
    onFile && onFile(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {!file ? (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            className={`flex flex-col items-center gap-5 rounded-2xl border-2 border-dashed p-12 cursor-pointer transition-all group
              ${dragOver
                ? 'border-primary bg-primary/10 scale-[1.01]'
                : 'border-white/10 bg-surface/30 hover:border-primary/50 hover:bg-primary/5'
              }`}
          >
            <motion.div
              animate={{ y: dragOver ? -8 : 0 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className={`size-16 rounded-full flex items-center justify-center transition-all
                ${dragOver ? 'bg-primary text-bg-dark' : 'bg-primary/10 text-primary group-hover:bg-primary/20'}`}
            >
              <Upload size={28} />
            </motion.div>
            <div className="text-center">
              <p className="text-slate-100 text-lg font-bold">{label}</p>
              <p className="text-slate-400 text-sm mt-1">Drag & drop or click to select · MP3, WAV, M4A · Max 50MB</p>
            </div>
            <span className="bg-primary text-bg-dark px-6 py-2.5 rounded-xl font-bold text-sm hover:brightness-110 transition neon-glow-sm">
              Select File
            </span>
            <input
              ref={inputRef}
              type="file"
              accept={accept}
              className="hidden"
              onChange={handleChange}
            />
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass rounded-2xl p-5 border border-primary/20 flex items-center gap-4"
          >
            <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <Music size={22} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-slate-100 truncate">{file.name}</p>
              <p className="text-xs text-slate-400 mt-0.5">
                {(file.size / 1024 / 1024).toFixed(2)} MB · {file.type || 'audio'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={18} className="text-success" />
              <button
                onClick={(e) => { e.stopPropagation(); removeFile() }}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-slate-400 hover:text-danger"
              >
                <X size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

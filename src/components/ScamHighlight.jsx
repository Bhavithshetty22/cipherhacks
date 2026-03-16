const SCAM_PHRASES = ['OTP', 'Account blocked', 'Urgent payment', 'Click here', 'Verify now',
  'Bank account', 'Social security', 'Gift card', 'Arrest warrant', 'Federal',
  'Immediate action', 'Suspend', 'Unauthorized', 'Password', 'Credit card',
  'Legal action', 'Tax department', 'Discrepancy', 'Confirm']

export default function ScamHighlight({ text }) {
  if (!text) return null

  const regex = new RegExp(`(${SCAM_PHRASES.join('|')})`, 'gi')
  const parts = text.split(regex)

  return (
    <p className="text-slate-200 leading-relaxed text-sm">
      {parts.map((part, i) => {
        const isMatch = SCAM_PHRASES.some(p => p.toLowerCase() === part.toLowerCase())
        return isMatch ? (
          <span key={i} className="scam-highlight">{part}</span>
        ) : (
          <span key={i}>{part}</span>
        )
      })}
    </p>
  )
}

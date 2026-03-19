import { motion } from 'framer-motion'

interface Props {
  current: number
  total: number
  completed: Set<number>
}

export default function ProgressBar({ current, total, completed }: Props) {
  const progress = ((current + 1) / total) * 100

  return (
    <div style={styles.container}>
      <div style={styles.barBg}>
        <motion.div
          style={styles.barFill}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </div>
      <div style={styles.dots}>
        {Array.from({ length: total }).map((_, i) => (
          <motion.div
            key={i}
            style={{
              ...styles.dot,
              background: i === current
                ? '#6366f1'
                : completed.has(i)
                ? '#10b981'
                : '#334155',
              boxShadow: i === current ? '0 0 10px rgba(99,102,241,0.5)' : 'none',
            }}
            animate={{ scale: i === current ? 1.3 : 1 }}
            transition={{ duration: 0.2 }}
          />
        ))}
      </div>
      <span style={styles.label}>{current + 1} / {total}</span>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: '12px 16px 8px',
    background: 'rgba(15, 23, 42, 0.95)',
    backdropFilter: 'blur(10px)',
    position: 'sticky',
    top: 0,
    zIndex: 50,
  },
  barBg: {
    height: 3,
    background: '#1e293b',
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 8,
  },
  barFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #6366f1, #06b6d4)',
    borderRadius: 2,
  },
  dots: {
    display: 'flex',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: '50%',
  },
  label: {
    display: 'block',
    textAlign: 'center',
    fontSize: 11,
    color: '#64748b',
    marginTop: 4,
  },
}

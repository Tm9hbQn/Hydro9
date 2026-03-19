import { motion } from 'framer-motion'
import { Brain, ChevronLeft, Droplets } from 'lucide-react'
import { pageVariants, pageTransition, s } from './shared'
import type { SectionProps } from './shared'

export default function Hero({ direction, goNext }: SectionProps) {
  return (
    <motion.div
      custom={direction}
      variants={pageVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={pageTransition}
      style={{ ...s.page, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}
    >
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        style={styles.iconWrap}
      >
        <Brain size={56} color="#6366f1" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h1 style={styles.title}>הפרעת קשב וריכוז</h1>
        <div style={styles.subtitle}>ADHD</div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        style={styles.description}
      >
        חוויית למידה אינטראקטיבית על הפרעת קשב וריכוז — הגדרות, אבחון, תסמינים,
        סטטיסטיקות וקווים מנחים לטיפול
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        style={styles.credits}
      >
        <Droplets size={16} color="#06b6d4" />
        <span>רכז הקורס: דיויד וייסמן — WISEWAY SPORTS</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        style={styles.statsRow}
      >
        <div style={styles.stat}>
          <span style={styles.statValue}>7-10%</span>
          <span style={styles.statLabel}>מהילדים</span>
        </div>
        <div style={styles.statDivider} />
        <div style={styles.stat}>
          <span style={styles.statValue}>90%</span>
          <span style={styles.statLabel}>תורשתי</span>
        </div>
        <div style={styles.statDivider} />
        <div style={styles.stat}>
          <span style={styles.statValue}>70%</span>
          <span style={styles.statLabel}>נמשך לבגרות</span>
        </div>
      </motion.div>

      <motion.button
        onClick={goNext}
        style={styles.startBtn}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
      >
        <span>להתחיל ללמוד</span>
        <ChevronLeft size={20} />
      </motion.button>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        style={{ fontSize: 12, color: '#64748b', marginTop: 16 }}
      >
        החלק ימינה/שמאלה לניווט בין מודולים
      </motion.p>
    </motion.div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  iconWrap: {
    width: 100,
    height: 100,
    borderRadius: '50%',
    background: 'rgba(99, 102, 241, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    border: '2px solid rgba(99, 102, 241, 0.2)',
  },
  title: {
    fontSize: 32,
    fontWeight: 800,
    background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 300,
    color: '#818cf8',
    letterSpacing: 4,
  },
  description: {
    fontSize: 14,
    color: '#94a3b8',
    lineHeight: 1.8,
    maxWidth: 340,
    marginTop: 20,
  },
  credits: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginTop: 16,
    fontSize: 12,
    color: '#64748b',
  },
  statsRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    marginTop: 28,
    padding: '16px 20px',
    background: '#1e293b',
    borderRadius: 16,
    border: '1px solid rgba(99, 102, 241, 0.15)',
  },
  stat: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 2,
  },
  statValue: {
    fontSize: 22,
    fontWeight: 800,
    color: '#6366f1',
  },
  statLabel: {
    fontSize: 11,
    color: '#94a3b8',
  },
  statDivider: {
    width: 1,
    height: 32,
    background: 'rgba(99,102,241,0.2)',
  },
  startBtn: {
    marginTop: 28,
    padding: '14px 32px',
    borderRadius: 14,
    border: 'none',
    background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
    color: 'white',
    fontSize: 16,
    fontWeight: 700,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    cursor: 'pointer',
    boxShadow: '0 4px 20px rgba(99, 102, 241, 0.4)',
  },
}

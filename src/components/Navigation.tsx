import { motion } from 'framer-motion'
import { Brain, BookOpen, Stethoscope, Activity, BarChart3, HeartPulse, HelpCircle } from 'lucide-react'
import type { Section } from '../data/content'

interface Props {
  sections: Section[]
  current: number
  onNavigate: (index: number) => void
  completed: Set<number>
}

const iconMap = [Brain, BookOpen, Stethoscope, Activity, BarChart3, HeartPulse, HelpCircle]

export default function Navigation({ sections, current, onNavigate, completed }: Props) {
  return (
    <nav style={styles.nav}>
      {sections.map((section, i) => {
        const Icon = iconMap[i]
        const isActive = i === current
        const isDone = completed.has(i)
        return (
          <motion.button
            key={section.id}
            onClick={() => onNavigate(i)}
            style={{
              ...styles.btn,
              color: isActive ? '#6366f1' : isDone ? '#10b981' : '#64748b',
            }}
            whileTap={{ scale: 0.9 }}
          >
            <Icon size={20} />
            {isActive && (
              <motion.div
                layoutId="nav-indicator"
                style={styles.indicator}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
          </motion.button>
        )
      })}
    </nav>
  )
}

const styles: Record<string, React.CSSProperties> = {
  nav: {
    position: 'fixed',
    bottom: 0,
    left: '50%',
    transform: 'translateX(-50%)',
    maxWidth: 480,
    width: '100%',
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    background: 'rgba(15, 23, 42, 0.95)',
    backdropFilter: 'blur(10px)',
    padding: '8px 4px',
    paddingBottom: 'max(8px, env(safe-area-inset-bottom))',
    borderTop: '1px solid rgba(99, 102, 241, 0.15)',
    zIndex: 50,
  },
  btn: {
    background: 'none',
    border: 'none',
    padding: '8px 6px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 2,
    position: 'relative',
    cursor: 'pointer',
  },
  indicator: {
    position: 'absolute',
    top: -8,
    left: '50%',
    transform: 'translateX(-50%)',
    width: 20,
    height: 3,
    borderRadius: 2,
    background: '#6366f1',
  },
}

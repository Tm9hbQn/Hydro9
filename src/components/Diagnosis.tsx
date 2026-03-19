import { useState } from 'react'
import { motion } from 'framer-motion'
import { UserCheck, ClipboardList, Monitor, FilePlus, ChevronLeft, ChevronRight, AlertTriangle } from 'lucide-react'
import { pageVariants, pageTransition, staggerContainer, fadeInUp, s } from './shared'
import type { SectionProps } from './shared'
import { diagnosisSteps, differentialDiagnosis } from '../data/content'

const stepIcons = [UserCheck, ClipboardList, Monitor, FilePlus]

export default function Diagnosis({ direction, goNext, goPrev }: SectionProps) {
  const [activeStep, setActiveStep] = useState(0)
  const [showDiff, setShowDiff] = useState(false)

  return (
    <motion.div
      custom={direction}
      variants={pageVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={pageTransition}
      style={s.page}
    >
      <h2 style={s.sectionTitle}>אבחון ADHD</h2>
      <p style={s.sectionSubtitle}>
        האבחון מבוצע על ידי רופאים מומחים (נוירולוג, פסיכיאטר או רופא ילדים התפתחותי).
        ההפרעה מוגדרת בישראל על פי DSM-5.
      </p>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <h3 style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9', marginBottom: 12 }}>
          שלבי האבחון
        </h3>

        <div style={styles.timeline}>
          {diagnosisSteps.map((step, i) => {
            const Icon = stepIcons[i]
            const isActive = i === activeStep
            return (
              <motion.div
                key={i}
                variants={fadeInUp}
                onClick={() => setActiveStep(i)}
                style={{
                  ...styles.timelineItem,
                  border: isActive ? '1px solid rgba(99,102,241,0.4)' : '1px solid rgba(99,102,241,0.1)',
                  background: isActive ? 'rgba(99,102,241,0.08)' : '#1e293b',
                }}
                whileTap={{ scale: 0.98 }}
              >
                <div style={styles.timelineRow}>
                  <div style={{
                    ...styles.stepCircle,
                    background: isActive ? '#6366f1' : '#334155',
                  }}>
                    <Icon size={18} color={isActive ? 'white' : '#94a3b8'} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{
                        ...s.badge,
                        background: isActive ? 'rgba(99,102,241,0.2)' : 'rgba(51,65,85,0.5)',
                        color: isActive ? '#818cf8' : '#64748b',
                      }}>
                        שלב {step.step}
                      </span>
                      <span style={{ fontSize: 14, fontWeight: 600, color: isActive ? '#f1f5f9' : '#94a3b8' }}>
                        {step.title}
                      </span>
                    </div>
                    {isActive && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.7, marginTop: 8 }}
                      >
                        {step.description}
                      </motion.p>
                    )}
                  </div>
                </div>
                {i < diagnosisSteps.length - 1 && (
                  <div style={styles.connector} />
                )}
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      <motion.div
        style={styles.ageBox}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <AlertTriangle size={18} color="#f59e0b" />
        <p style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.7 }}>
          <strong style={{ color: '#fbbf24' }}>גיל הרך (0-5):</strong> קשה לאבחן הפרעות קשב כיוון שזוהי תקופת מעבר עם שינויים התפתחותיים רבים. מומלץ לבצע אבחון מקיף בגיל 5, לקראת בית הספר.
        </p>
      </motion.div>

      <motion.button
        onClick={() => setShowDiff(!showDiff)}
        style={styles.toggleBtn}
        whileTap={{ scale: 0.98 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {showDiff ? 'הסתר אבחנה מבדלת' : 'הצג אבחנה מבדלת'}
      </motion.button>

      <motion.div
        initial={false}
        animate={{ height: showDiff ? 'auto' : 0, opacity: showDiff ? 1 : 0 }}
        style={{ overflow: 'hidden' }}
        transition={{ duration: 0.3 }}
      >
        <div style={{ ...s.card, marginTop: 12 }}>
          <p style={{ fontSize: 13, color: '#94a3b8', marginBottom: 12, lineHeight: 1.6 }}>
            באבחנה המבדלת שוללים סיבות אפשריות שונות העלולות לגרום לתסמינים דומים:
          </p>
          {differentialDiagnosis.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              style={styles.diffItem}
            >
              <div style={styles.diffDot} />
              <span style={{ fontSize: 13, color: '#cbd5e1' }}>{item}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <div style={s.navRow}>
        <motion.button
          onClick={goPrev}
          style={{ ...s.navButton, background: '#1e293b', color: '#94a3b8' }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronRight size={18} />
        </motion.button>
        <motion.button
          onClick={goNext}
          style={{ ...s.navButton, background: 'linear-gradient(135deg, #6366f1, #4f46e5)', color: 'white' }}
          whileTap={{ scale: 0.95 }}
        >
          תסמינים
          <ChevronLeft size={18} />
        </motion.button>
      </div>
    </motion.div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  timeline: {
    display: 'flex',
    flexDirection: 'column',
    gap: 0,
  },
  timelineItem: {
    borderRadius: 12,
    padding: 14,
    cursor: 'pointer',
    marginBottom: 2,
    position: 'relative',
  },
  timelineRow: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 12,
  },
  stepCircle: {
    width: 38,
    height: 38,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  connector: {
    position: 'absolute',
    right: 34,
    bottom: -4,
    width: 2,
    height: 8,
    background: 'rgba(99,102,241,0.2)',
  },
  ageBox: {
    display: 'flex',
    gap: 10,
    alignItems: 'flex-start',
    padding: 14,
    background: 'rgba(245, 158, 11, 0.08)',
    borderRadius: 12,
    border: '1px solid rgba(245, 158, 11, 0.15)',
    marginTop: 16,
  },
  toggleBtn: {
    width: '100%',
    padding: '10px 16px',
    background: '#1e293b',
    border: '1px solid rgba(99,102,241,0.2)',
    borderRadius: 10,
    color: '#818cf8',
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
    marginTop: 12,
  },
  diffItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '6px 0',
  },
  diffDot: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    background: '#ef4444',
    flexShrink: 0,
  },
}

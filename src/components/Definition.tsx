import { useState } from 'react'
import { motion } from 'framer-motion'
import { Cloud, Zap, Merge, ChevronLeft, ChevronRight, Info } from 'lucide-react'
import { pageVariants, pageTransition, staggerContainer, fadeInUp, s } from './shared'
import type { SectionProps } from './shared'
import { adhdTypes } from '../data/content'

const iconMap = { cloud: Cloud, zap: Zap, merge: Merge }

export default function Definition({ direction, goNext, goPrev }: SectionProps) {
  const [expanded, setExpanded] = useState<number | null>(null)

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
      <h2 style={s.sectionTitle}>הגדרה וסוגים</h2>
      <p style={s.sectionSubtitle}>
        הפרעת קשב וריכוז (ADHD) היא הפרעה נוירו-התפתחותית שכיחה המאופיינת במוסחות, אימפולסיביות ותנועתיות יתר. היא מולדת ומשפיעה על תפקודים ניהוליים ורגשיים.
      </p>

      <motion.div
        style={styles.brainBox}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
      >
        <Info size={18} color="#06b6d4" />
        <p style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.7 }}>
          מקור ההפרעה הוא בתפקוד שונה של אזורי מוח שונים, ובעיקר של האונה המצחית, האחראית על ויסות ושליטה בפעילויות הדורשות ניהול התנהגות.
        </p>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        style={{ marginTop: 16 }}
      >
        <h3 style={{ fontSize: 16, fontWeight: 700, color: '#f1f5f9', marginBottom: 12 }}>
          שלושת הסוגים
        </h3>
        {adhdTypes.map((type, i) => {
          const Icon = iconMap[type.icon as keyof typeof iconMap]
          const isExpanded = expanded === i
          return (
            <motion.div
              key={type.code}
              variants={fadeInUp}
              style={{
                ...s.card,
                borderRight: `4px solid ${type.color}`,
                cursor: 'pointer',
              }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setExpanded(isExpanded ? null : i)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: `${type.color}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Icon size={22} color={type.color} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ ...s.badge, background: `${type.color}20`, color: type.color }}>
                      {type.code}
                    </span>
                    <span style={{ fontSize: 15, fontWeight: 600, color: '#f1f5f9' }}>
                      {type.title}
                    </span>
                  </div>
                  <p style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>
                    {type.subtitle}
                  </p>
                </div>
              </div>
              <motion.div
                initial={false}
                animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
                style={{ overflow: 'hidden' }}
                transition={{ duration: 0.3 }}
              >
                <p style={{ ...s.cardText, marginTop: 12 }}>
                  {type.description}
                </p>
              </motion.div>
            </motion.div>
          )
        })}
      </motion.div>

      <motion.div
        style={styles.factBox}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <span style={{ fontSize: 24 }}>&#x1F4A1;</span>
        <div>
          <p style={{ fontSize: 13, color: '#fbbf24', fontWeight: 600 }}>עובדה</p>
          <p style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.6 }}>
            לכשליש מהילדים הסובלים מ-ADHD יש לפחות הורה אחד הסובל מההפרעה. לכשליש מהמבוגרים יהיה ילד אחד לפחות עם ההפרעה.
          </p>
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
          אבחון
          <ChevronLeft size={18} />
        </motion.button>
      </div>
    </motion.div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  brainBox: {
    display: 'flex',
    gap: 10,
    alignItems: 'flex-start',
    padding: 14,
    background: 'rgba(6, 182, 212, 0.08)',
    borderRadius: 12,
    border: '1px solid rgba(6, 182, 212, 0.15)',
  },
  factBox: {
    display: 'flex',
    gap: 12,
    alignItems: 'flex-start',
    padding: 16,
    background: 'rgba(245, 158, 11, 0.08)',
    borderRadius: 12,
    border: '1px solid rgba(245, 158, 11, 0.15)',
    marginTop: 16,
  },
}

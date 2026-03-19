import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, LayoutList, Eye, ThumbsUp, MessageCircle, ChevronLeft, ChevronRight, GraduationCap, Briefcase, Users, Home, Smile, Sparkles } from 'lucide-react'
import { pageVariants, pageTransition, staggerContainer, fadeInUp, s } from './shared'
import type { SectionProps } from './shared'
import { treatmentGuidelines, expectedChanges } from '../data/content'

const guideIcons = [Shield, LayoutList, Eye, ThumbsUp, MessageCircle]
const changeIcons: Record<string, typeof GraduationCap> = {
  'graduation-cap': GraduationCap,
  'briefcase': Briefcase,
  'users': Users,
  'home': Home,
  'smile': Smile,
}

export default function Treatment({ direction, goNext, goPrev }: SectionProps) {
  const [activeGuide, setActiveGuide] = useState<number | null>(null)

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
      <h2 style={s.sectionTitle}>קווים מנחים לטיפול</h2>
      <p style={s.sectionSubtitle}>
        עקרונות מרכזיים לטיפול אפקטיבי בהפרעת קשב וריכוז, בסביבות לימודיות וטיפוליות
      </p>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {treatmentGuidelines.map((guide, i) => {
          const Icon = guideIcons[i]
          const isActive = activeGuide === i
          return (
            <motion.div
              key={i}
              variants={fadeInUp}
              onClick={() => setActiveGuide(isActive ? null : i)}
              style={{
                ...s.card,
                cursor: 'pointer',
                borderRight: `3px solid ${isActive ? '#6366f1' : '#334155'}`,
                background: isActive ? 'rgba(99,102,241,0.06)' : '#1e293b',
              }}
              whileTap={{ scale: 0.98 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <motion.div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: isActive ? 'rgba(99,102,241,0.15)' : '#33415566',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                  animate={{ rotate: isActive ? [0, -5, 5, 0] : 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <Icon size={20} color={isActive ? '#818cf8' : '#64748b'} />
                </motion.div>
                <div style={{ flex: 1 }}>
                  <span style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: isActive ? '#f1f5f9' : '#cbd5e1',
                  }}>
                    {guide.title}
                  </span>
                  <span style={{
                    ...s.badge,
                    fontSize: 10,
                    marginRight: 8,
                    background: isActive ? 'rgba(99,102,241,0.15)' : '#33415544',
                    color: isActive ? '#818cf8' : '#64748b',
                  }}>
                    {i + 1}/{treatmentGuidelines.length}
                  </span>
                </div>
              </div>
              <AnimatePresence>
                {isActive && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.7, marginTop: 12 }}
                  >
                    {guide.description}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Expected Changes */}
      <motion.div
        style={styles.changesBox}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
          <Sparkles size={18} color="#fbbf24" />
          <h3 style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9', margin: 0 }}>
            השינוי הצפוי
          </h3>
        </div>
        <p style={{ fontSize: 13, color: '#94a3b8', marginBottom: 14, lineHeight: 1.6 }}>
          היכולת להתמקד ולהתרכז משתפרת בתחומים אלה:
        </p>
        <div style={styles.changesGrid}>
          {expectedChanges.map((change, i) => {
            const Icon = changeIcons[change.icon] || Smile
            return (
              <motion.div
                key={i}
                style={styles.changeItem}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div style={styles.changeIcon}>
                  <Icon size={20} color="#10b981" />
                </div>
                <span style={{ fontSize: 12, color: '#cbd5e1', textAlign: 'center' }}>
                  {change.area}
                </span>
              </motion.div>
            )
          })}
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
          style={{ ...s.navButton, background: 'linear-gradient(135deg, #f59e0b, #ef4444)', color: 'white' }}
          whileTap={{ scale: 0.95 }}
        >
          בחן את עצמך
          <ChevronLeft size={18} />
        </motion.button>
      </div>
    </motion.div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  changesBox: {
    padding: 20,
    background: 'rgba(16, 185, 129, 0.04)',
    borderRadius: 16,
    border: '1px solid rgba(16, 185, 129, 0.12)',
    marginTop: 16,
  },
  changesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 10,
  },
  changeItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    background: '#1e293b',
    borderRadius: 12,
  },
  changeIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    background: 'rgba(16, 185, 129, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
}

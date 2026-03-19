import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, Zap, Target, ChevronLeft, ChevronRight } from 'lucide-react'
import { pageVariants, pageTransition, s } from './shared'
import type { SectionProps } from './shared'
import { attentionSymptoms, hyperactivitySymptoms, impulsivitySymptoms } from '../data/content'

const tabs = [
  { id: 'attention', label: 'חוסר ריכוז', icon: Eye, color: '#6366f1', items: attentionSymptoms },
  { id: 'hyperactivity', label: 'היפראקטיביות', icon: Zap, color: '#f59e0b', items: hyperactivitySymptoms },
  { id: 'impulsivity', label: 'אימפולסיביות', icon: Target, color: '#ef4444', items: impulsivitySymptoms },
]

export default function Symptoms({ direction, goNext, goPrev }: SectionProps) {
  const [activeTab, setActiveTab] = useState(0)
  const currentTab = tabs[activeTab]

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
      <h2 style={s.sectionTitle}>תסמינים עיקריים</h2>
      <p style={s.sectionSubtitle}>
        ההפרעה מתבטאת בשלושה תחומים מרכזיים. לחצו על כל קטגוריה לצפייה בתסמינים.
      </p>

      <div style={styles.tabsRow}>
        {tabs.map((tab, i) => {
          const Icon = tab.icon
          const isActive = i === activeTab
          return (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(i)}
              style={{
                ...styles.tab,
                background: isActive ? `${tab.color}15` : '#1e293b',
                borderColor: isActive ? tab.color : 'transparent',
                color: isActive ? tab.color : '#64748b',
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon size={18} />
              <span style={{ fontSize: 12, fontWeight: 600 }}>{tab.label}</span>
              <span style={{
                ...s.badge,
                fontSize: 10,
                padding: '2px 8px',
                background: isActive ? `${tab.color}20` : '#33415533',
                color: isActive ? tab.color : '#64748b',
              }}>
                {tab.items.length}
              </span>
            </motion.button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.25 }}
        >
          <div style={{
            ...s.card,
            borderTop: `3px solid ${currentTab.color}`,
          }}>
            {currentTab.items.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                style={styles.symptomItem}
              >
                <motion.div
                  style={{
                    ...styles.symptomNum,
                    background: `${currentTab.color}20`,
                    color: currentTab.color,
                  }}
                  whileHover={{ scale: 1.1 }}
                >
                  {i + 1}
                </motion.div>
                <span style={{ fontSize: 14, color: '#cbd5e1', lineHeight: 1.6, flex: 1 }}>
                  {item}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      <motion.div
        style={styles.adultBox}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <h4 style={{ fontSize: 14, fontWeight: 700, color: '#818cf8', marginBottom: 8 }}>
          במבוגרים
        </h4>
        <p style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.7 }}>
          אין אפשרות להתרכז ליותר מכמה דקות. מוסחות גבוהה, צורך מתמיד בתנועה,
          אימפולסיביות בתגובות, ודחיינות — נטייה לדחות משימות הדורשות מאמץ קשב וריכוז.
        </p>
      </motion.div>

      <motion.div
        style={styles.visualBar}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <h4 style={{ fontSize: 14, fontWeight: 600, color: '#f1f5f9', marginBottom: 12 }}>
          התפלגות התסמינים
        </h4>
        {tabs.map((tab) => (
          <div key={tab.id} style={{ marginBottom: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontSize: 12, color: '#94a3b8' }}>{tab.label}</span>
              <span style={{ fontSize: 12, color: tab.color, fontWeight: 600 }}>{tab.items.length}</span>
            </div>
            <div style={styles.barBg}>
              <motion.div
                style={{
                  height: '100%',
                  borderRadius: 4,
                  background: tab.color,
                }}
                initial={{ width: 0 }}
                animate={{ width: `${(tab.items.length / attentionSymptoms.length) * 100}%` }}
                transition={{ duration: 0.8, delay: 0.6 }}
              />
            </div>
          </div>
        ))}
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
          סטטיסטיקה
          <ChevronLeft size={18} />
        </motion.button>
      </div>
    </motion.div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  tabsRow: {
    display: 'flex',
    gap: 6,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 4,
    padding: '10px 4px',
    borderRadius: 12,
    border: '1.5px solid',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  symptomItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 12,
    padding: '10px 0',
    borderBottom: '1px solid rgba(51,65,85,0.4)',
  },
  symptomNum: {
    width: 28,
    height: 28,
    borderRadius: 8,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 12,
    fontWeight: 700,
    flexShrink: 0,
  },
  adultBox: {
    padding: 16,
    background: 'rgba(99, 102, 241, 0.06)',
    borderRadius: 12,
    border: '1px solid rgba(99, 102, 241, 0.15)',
    marginTop: 16,
  },
  visualBar: {
    padding: 16,
    background: '#1e293b',
    borderRadius: 12,
    marginTop: 12,
  },
  barBg: {
    height: 8,
    background: '#0f172a',
    borderRadius: 4,
    overflow: 'hidden',
  },
}

import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'
import { ChevronLeft, ChevronRight, TrendingUp } from 'lucide-react'
import { pageVariants, pageTransition, s } from './shared'
import type { SectionProps } from './shared'
import { smokingData, drugUseData, substanceByAge } from '../data/content'

const SMOKING_COLORS = ['#10b981', '#f59e0b', '#ef4444']
const DRUG_COLORS = ['#10b981', '#ef4444']

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number; color?: string; payload?: { color?: string } }> }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: '#1e293b',
      border: '1px solid rgba(99,102,241,0.2)',
      borderRadius: 8,
      padding: '8px 12px',
      fontSize: 12,
      direction: 'rtl',
    }}>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color || p.payload?.color || '#f1f5f9' }}>
          {p.name}: {p.value}%
        </div>
      ))}
    </div>
  )
}

export default function Statistics({ direction, goNext, goPrev }: SectionProps) {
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
      <h2 style={s.sectionTitle}>נתונים וסטטיסטיקה</h2>
      <p style={s.sectionSubtitle}>
        מחקרים מראים קשר ישיר בין ADHD ללא טיפול לבין שימוש בחומרים מסוכנים
      </p>

      {/* Smoking Chart */}
      <motion.div
        style={{ ...s.card, paddingBottom: 8 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 style={styles.chartTitle}>עישון עד גיל 20</h3>
        <p style={styles.chartSub}>אחוזי עישון לפי סוג טיפול</p>
        <div style={{ height: 220, direction: 'ltr' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={smokingData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
                nameKey="name"
                label={({ value }) => `${value}%`}
                animationBegin={300}
                animationDuration={800}
              >
                {smokingData.map((_entry, i) => (
                  <Cell key={i} fill={SMOKING_COLORS[i]} />
                ))}
              </Pie>
              <Legend
                formatter={(value: string) => <span style={{ color: '#94a3b8', fontSize: 11, direction: 'rtl' }}>{value}</span>}
              />
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Drug Use Chart */}
      <motion.div
        style={{ ...s.card, paddingBottom: 8 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h3 style={styles.chartTitle}>שימוש בסמים ואלכוהול — בני נוער 12-18</h3>
        <p style={styles.chartSub}>השוואה בין נוטלי ריטאלין לללא טיפול תרופתי</p>
        <div style={styles.pillsRow}>
          {drugUseData.map((d) => (
            <div key={d.name} style={styles.pillStat}>
              <motion.div
                style={{ ...styles.pillCircle, border: `3px solid ${d.color}` }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.6, type: 'spring' }}
              >
                <span style={{ fontSize: 22, fontWeight: 800, color: d.color }}>{d.value}%</span>
              </motion.div>
              <span style={{ fontSize: 12, color: '#94a3b8', textAlign: 'center' }}>{d.name}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Substance by Age Chart */}
      <motion.div
        style={{ ...s.card, paddingBottom: 8 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <TrendingUp size={18} color="#ef4444" />
          <h3 style={styles.chartTitle}>שימוש בחומרים לפי גיל</h3>
        </div>
        <p style={styles.chartSub}>השוואה: ADHD מול אוכלוסייה כללית</p>
        <div style={{ height: 240, direction: 'ltr' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={substanceByAge} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis
                dataKey="age"
                tick={{ fill: '#94a3b8', fontSize: 12 }}
                axisLine={{ stroke: '#334155' }}
                label={{ value: 'גיל', position: 'insideBottom', offset: -2, fill: '#64748b', fontSize: 11 }}
              />
              <YAxis
                tick={{ fill: '#94a3b8', fontSize: 12 }}
                axisLine={{ stroke: '#334155' }}
                tickFormatter={(v: number) => `${v}%`}
                domain={[0, 60]}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="adhd" name="ADHD" fill="#ef4444" radius={[4, 4, 0, 0]} animationDuration={800} />
              <Bar dataKey="general" name="אוכלוסייה כללית" fill="#06b6d4" radius={[4, 4, 0, 0]} animationDuration={800} />
              <Legend
                formatter={(value: string) => <span style={{ color: '#94a3b8', fontSize: 11 }}>{value}</span>}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Key insight */}
      <motion.div
        style={styles.insightBox}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <div style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.7 }}>
          <strong style={{ color: '#10b981' }}>תובנה:</strong> טיפול תרופתי (ריטאלין) מפחית משמעותית את הסיכון לשימוש בחומרים. מ-38% שימוש בסמים ללא טיפול, לעומת 12% בלבד עם טיפול תרופתי.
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
          טיפול
          <ChevronLeft size={18} />
        </motion.button>
      </div>
    </motion.div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  chartTitle: {
    fontSize: 15,
    fontWeight: 700,
    color: '#f1f5f9',
    margin: 0,
  },
  chartSub: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 12,
    marginTop: 2,
  },
  pillsRow: {
    display: 'flex',
    justifyContent: 'space-around',
    padding: '16px 0',
  },
  pillStat: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
  },
  pillCircle: {
    width: 80,
    height: 80,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#0f172a',
  },
  insightBox: {
    padding: 16,
    background: 'rgba(16, 185, 129, 0.06)',
    borderRadius: 12,
    border: '1px solid rgba(16, 185, 129, 0.15)',
    marginTop: 12,
  },
}

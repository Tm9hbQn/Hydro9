import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle, Trophy, RotateCcw, ChevronRight, Sparkles } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import { pageVariants, pageTransition, s } from './shared'
import type { SectionProps } from './shared'
import { quizQuestions } from '../data/content'

export default function Quiz({ direction, goPrev }: SectionProps) {
  const [currentQ, setCurrentQ] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [answers, setAnswers] = useState<(boolean | null)[]>(Array(quizQuestions.length).fill(null))
  const [showResult, setShowResult] = useState(false)
  const [finished, setFinished] = useState(false)

  const question = quizQuestions[currentQ]
  const isAnswered = selected !== null
  const isCorrect = selected === question.correct

  const handleSelect = useCallback((idx: number) => {
    if (isAnswered) return
    setSelected(idx)
    setShowResult(true)
    setAnswers(prev => {
      const next = [...prev]
      next[currentQ] = idx === question.correct
      return next
    })
  }, [isAnswered, currentQ, question.correct])

  const handleNext = useCallback(() => {
    if (currentQ < quizQuestions.length - 1) {
      setCurrentQ(prev => prev + 1)
      setSelected(null)
      setShowResult(false)
    } else {
      setFinished(true)
    }
  }, [currentQ])

  const reset = useCallback(() => {
    setCurrentQ(0)
    setSelected(null)
    setShowResult(false)
    setAnswers(Array(quizQuestions.length).fill(null))
    setFinished(false)
  }, [])

  const correctCount = answers.filter(a => a === true).length
  const wrongCount = answers.filter(a => a === false).length
  const score = Math.round((correctCount / quizQuestions.length) * 100)

  const pieData = [
    { name: 'נכון', value: correctCount, color: '#10b981' },
    { name: 'שגוי', value: wrongCount, color: '#ef4444' },
    { name: 'לא נענה', value: quizQuestions.length - correctCount - wrongCount, color: '#334155' },
  ]

  if (finished) {
    return (
      <motion.div
        custom={direction}
        variants={pageVariants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={pageTransition}
        style={{ ...s.page, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          <Trophy size={56} color={score >= 70 ? '#fbbf24' : '#94a3b8'} />
        </motion.div>

        <h2 style={{ ...s.sectionTitle, marginTop: 16 }}>
          {score >= 80 ? 'מצוין!' : score >= 60 ? 'כל הכבוד!' : 'כדאי לחזור על החומר'}
        </h2>

        <div style={{ height: 180, width: 180, margin: '8px auto', direction: 'ltr' }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={pieData.filter(d => d.value > 0)}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={75}
                paddingAngle={4}
                dataKey="value"
                animationDuration={800}
              >
                {pieData.filter(d => d.value > 0).map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        <motion.div
          style={styles.scoreBox}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <span style={{ fontSize: 48, fontWeight: 800, color: score >= 70 ? '#10b981' : '#f59e0b' }}>
            {score}%
          </span>
          <span style={{ fontSize: 14, color: '#94a3b8' }}>
            {correctCount} מתוך {quizQuestions.length} תשובות נכונות
          </span>
        </motion.div>

        <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
          {answers.map((a, i) => (
            <motion.div
              key={i}
              style={{
                width: 28,
                height: 28,
                borderRadius: 8,
                background: a ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5 + i * 0.05 }}
            >
              {a ? <CheckCircle size={16} color="#10b981" /> : <XCircle size={16} color="#ef4444" />}
            </motion.div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 12, marginTop: 28 }}>
          <motion.button
            onClick={reset}
            style={{
              ...s.navButton,
              background: '#1e293b',
              color: '#94a3b8',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
            whileTap={{ scale: 0.95 }}
          >
            <RotateCcw size={16} />
            נסה שוב
          </motion.button>
          <motion.button
            onClick={goPrev}
            style={{
              ...s.navButton,
              background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
              color: 'white',
            }}
            whileTap={{ scale: 0.95 }}
          >
            חזרה לחומר
          </motion.button>
        </div>
      </motion.div>
    )
  }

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
      <h2 style={s.sectionTitle}>בחן את עצמך</h2>

      {/* Progress dots */}
      <div style={styles.dotsRow}>
        {quizQuestions.map((_, i) => (
          <div
            key={i}
            style={{
              ...styles.dot,
              background:
                answers[i] === true ? '#10b981' :
                answers[i] === false ? '#ef4444' :
                i === currentQ ? '#6366f1' : '#334155',
            }}
          />
        ))}
      </div>

      <p style={{ fontSize: 12, color: '#64748b', textAlign: 'center', marginBottom: 16 }}>
        שאלה {currentQ + 1} מתוך {quizQuestions.length}
      </p>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.25 }}
        >
          <div style={styles.questionCard}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <Sparkles size={18} color="#fbbf24" />
              <span style={{ fontSize: 11, color: '#64748b' }}>שאלה {currentQ + 1}</span>
            </div>
            <p style={{ fontSize: 16, fontWeight: 600, color: '#f1f5f9', lineHeight: 1.6 }}>
              {question.question}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 16 }}>
            {question.options.map((option, i) => {
              const isThis = selected === i
              const isRight = i === question.correct
              let bg = '#1e293b'
              let border = '1px solid rgba(99,102,241,0.1)'
              let color = '#cbd5e1'

              if (showResult && isRight) {
                bg = 'rgba(16, 185, 129, 0.12)'
                border = '1px solid #10b981'
                color = '#10b981'
              } else if (showResult && isThis && !isCorrect) {
                bg = 'rgba(239, 68, 68, 0.12)'
                border = '1px solid #ef4444'
                color = '#ef4444'
              } else if (isThis) {
                bg = 'rgba(99,102,241,0.1)'
                border = '1px solid #6366f1'
              }

              return (
                <motion.button
                  key={i}
                  onClick={() => handleSelect(i)}
                  style={{
                    ...styles.optionBtn,
                    background: bg,
                    border,
                    color,
                  }}
                  whileTap={!isAnswered ? { scale: 0.98 } : {}}
                  layout
                >
                  <span style={{
                    ...styles.optionNum,
                    background: showResult && isRight
                      ? 'rgba(16,185,129,0.2)'
                      : showResult && isThis && !isCorrect
                      ? 'rgba(239,68,68,0.2)'
                      : '#33415566',
                    color: showResult && isRight ? '#10b981' : showResult && isThis && !isCorrect ? '#ef4444' : '#94a3b8',
                  }}>
                    {String.fromCharCode(1488 + i)}
                  </span>
                  <span style={{ flex: 1, textAlign: 'right' }}>{option}</span>
                  {showResult && isRight && <CheckCircle size={18} color="#10b981" />}
                  {showResult && isThis && !isCorrect && <XCircle size={18} color="#ef4444" />}
                </motion.button>
              )
            })}
          </div>

          <AnimatePresence>
            {showResult && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                style={{
                  ...styles.explanationBox,
                  borderColor: isCorrect ? '#10b981' : '#ef4444',
                  background: isCorrect ? 'rgba(16,185,129,0.06)' : 'rgba(239,68,68,0.06)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  {isCorrect
                    ? <CheckCircle size={18} color="#10b981" />
                    : <XCircle size={18} color="#ef4444" />
                  }
                  <span style={{ fontSize: 14, fontWeight: 700, color: isCorrect ? '#10b981' : '#ef4444' }}>
                    {isCorrect ? 'תשובה נכונה!' : 'תשובה שגויה'}
                  </span>
                </div>
                <p style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.7 }}>
                  {question.explanation}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>

      <div style={s.navRow}>
        <motion.button
          onClick={goPrev}
          style={{ ...s.navButton, background: '#1e293b', color: '#94a3b8' }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronRight size={16} />
        </motion.button>
        {isAnswered && (
          <motion.button
            onClick={handleNext}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ ...s.navButton, background: 'linear-gradient(135deg, #6366f1, #4f46e5)', color: 'white' }}
            whileTap={{ scale: 0.95 }}
          >
            {currentQ < quizQuestions.length - 1 ? 'שאלה הבאה' : 'סיום'}
          </motion.button>
        )}
      </div>
    </motion.div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  dotsRow: {
    display: 'flex',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: '50%',
    transition: 'all 0.3s',
  },
  questionCard: {
    background: '#1e293b',
    borderRadius: 16,
    padding: 20,
    border: '1px solid rgba(99,102,241,0.15)',
  },
  optionBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '14px 16px',
    borderRadius: 12,
    fontSize: 14,
    fontWeight: 500,
    cursor: 'pointer',
    width: '100%',
    textAlign: 'right',
    transition: 'all 0.2s',
  },
  optionNum: {
    width: 28,
    height: 28,
    borderRadius: 8,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 14,
    fontWeight: 700,
    flexShrink: 0,
  },
  explanationBox: {
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
    border: '1px solid',
  },
  scoreBox: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 4,
  },
}

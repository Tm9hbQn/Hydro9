import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import { sections } from './data/content'
import Hero from './components/Hero'
import Definition from './components/Definition'
import Diagnosis from './components/Diagnosis'
import Symptoms from './components/Symptoms'
import Statistics from './components/Statistics'
import Treatment from './components/Treatment'
import Quiz from './components/Quiz'
import Navigation from './components/Navigation'
import ProgressBar from './components/ProgressBar'

function App() {
  const [currentSection, setCurrentSection] = useState(0)
  const [completedSections, setCompletedSections] = useState<Set<number>>(new Set())
  const [direction, setDirection] = useState(0)

  const markCompleted = useCallback((index: number) => {
    setCompletedSections(prev => new Set(prev).add(index))
  }, [])

  const goToSection = useCallback((index: number) => {
    setDirection(index > currentSection ? 1 : -1)
    setCurrentSection(index)
    markCompleted(currentSection)
  }, [currentSection, markCompleted])

  const goNext = useCallback(() => {
    if (currentSection < sections.length - 1) {
      goToSection(currentSection + 1)
    }
  }, [currentSection, goToSection])

  const goPrev = useCallback(() => {
    if (currentSection > 0) {
      goToSection(currentSection - 1)
    }
  }, [currentSection, goToSection])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goNext()
      if (e.key === 'ArrowRight') goPrev()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goNext, goPrev])

  useEffect(() => {
    let startX = 0
    let startY = 0
    const handleTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX
      startY = e.touches[0].clientY
    }
    const handleTouchEnd = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - startX
      const dy = e.changedTouches[0].clientY - startY
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 60) {
        if (dx > 0) goNext()
        else goPrev()
      }
    }
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchend', handleTouchEnd, { passive: true })
    return () => {
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchend', handleTouchEnd)
    }
  }, [goNext, goPrev])

  const renderSection = () => {
    const props = { direction, goNext, goPrev }
    switch (currentSection) {
      case 0: return <Hero key="hero" {...props} />
      case 1: return <Definition key="definition" {...props} />
      case 2: return <Diagnosis key="diagnosis" {...props} />
      case 3: return <Symptoms key="symptoms" {...props} />
      case 4: return <Statistics key="statistics" {...props} />
      case 5: return <Treatment key="treatment" {...props} />
      case 6: return <Quiz key="quiz" {...props} />
      default: return <Hero key="hero" {...props} />
    }
  }

  return (
    <div style={styles.container}>
      <ProgressBar
        current={currentSection}
        total={sections.length}
        completed={completedSections}
      />
      <div style={styles.content}>
        <AnimatePresence mode="wait" custom={direction}>
          {renderSection()}
        </AnimatePresence>
      </div>
      <Navigation
        sections={sections}
        current={currentSection}
        onNavigate={goToSection}
        completed={completedSections}
      />
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    maxWidth: 480,
    margin: '0 auto',
    position: 'relative',
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    overflow: 'auto',
    paddingBottom: 80,
  },
}

export default App

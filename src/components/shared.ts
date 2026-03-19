import type { CSSProperties } from 'react'
import type { Variants } from 'framer-motion'

export interface SectionProps {
  direction: number
  goNext: () => void
  goPrev: () => void
}

export const pageVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? -300 : 300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
}

export const pageTransition = {
  type: 'tween' as const,
  duration: 0.35,
  ease: 'easeInOut' as const,
}

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export const s: Record<string, CSSProperties> = {
  page: {
    padding: '20px 16px',
    minHeight: 'calc(100vh - 80px)',
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 700,
    background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginBottom: 8,
    textAlign: 'center' as const,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#94a3b8',
    textAlign: 'center' as const,
    marginBottom: 24,
    lineHeight: 1.6,
  },
  card: {
    background: '#1e293b',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    border: '1px solid rgba(99, 102, 241, 0.1)',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 600,
    color: '#f1f5f9',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    color: '#94a3b8',
    lineHeight: 1.7,
  },
  badge: {
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: 20,
    fontSize: 12,
    fontWeight: 600,
  },
  navButton: {
    padding: '12px 24px',
    borderRadius: 12,
    border: 'none',
    fontSize: 15,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  navRow: {
    display: 'flex',
    gap: 12,
    justifyContent: 'center',
    marginTop: 24,
    paddingBottom: 8,
  },
}

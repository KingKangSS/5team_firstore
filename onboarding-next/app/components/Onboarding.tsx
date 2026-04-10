'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { AnimatePresence, motion } from 'motion/react'
import { Send, Zap, Shield, TrendingUp, ChevronLeft, ChevronRight } from 'lucide-react'

const slides = [
  {
    id: 0,
    icon: Send,
    title: '지금 뜨는 메뉴,\n먼저 아는 가게',
    description: '실시간 트렌드 분석부터 SNS 마케팅까지\n우리 가게 매출을 높이는 모든 것을 한 곳에서',
    iconStyle: 'bg-[#3B5BDB]',
    iconShadow: 'shadow-[0_12px_32px_rgba(59,91,219,0.45)]',
  },
  {
    id: 1,
    icon: Zap,
    title: '트렌드 피드',
    description: 'AI의 트렌드 검색\n레시피 인사이트 부터 마케팅까지',
    iconStyle: 'bg-gradient-to-br from-[#74B9FF] to-[#3B5BDB]',
    iconShadow: 'shadow-[0_12px_32px_rgba(59,91,219,0.35)]',
  },
  {
    id: 2,
    icon: Shield,
    title: 'SNS 미리보기',
    description: '클릭한번으로 SNS\n콘텐츠와 해시태그 자동완성',
    iconStyle: 'bg-[#4263EB]',
    iconShadow: 'shadow-[0_12px_32px_rgba(66,99,235,0.45)]',
  },
  {
    id: 3,
    icon: TrendingUp,
    title: '마케팅 스튜디오',
    description: '요즘 뜨는 SNS 분석\nAI의 경쟁사 분석 제공',
    iconStyle: 'bg-gradient-to-br from-[#5C7CFA] to-[#3B5BDB]',
    iconShadow: 'shadow-[0_12px_32px_rgba(59,91,219,0.45)]',
  },
]

export default function Onboarding() {
  const router = useRouter()
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1)
    setCurrent(index)
  }

  const next = () => { if (current < slides.length - 1) goTo(current + 1) }
  const prev = () => { if (current > 0) goTo(current - 1) }

  const slide = slides[current]
  const Icon = slide.icon
  const isFirst = current === 0
  const isLast = current === slides.length - 1

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0 }),
  }

  return (
    <div className="flex items-center justify-center min-h-screen sm:bg-gray-200">
      <div
        className="relative flex flex-col overflow-hidden w-full h-dvh sm:w-[390px] sm:h-[844px] sm:rounded-[40px] sm:shadow-2xl"
        style={{ background: 'linear-gradient(160deg, #EEF0FF 0%, #F4F6FF 60%, #EDF0FF 100%)' }}
      >
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={current}
            className="absolute inset-0 flex flex-col"
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          >
            <div className="flex-1 flex flex-col items-center justify-center gap-10 px-10 pb-4" style={{ paddingTop: 80 }}>
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.05, type: 'spring', stiffness: 220, damping: 20 }}
                className={`flex items-center justify-center rounded-full ${slide.iconStyle} ${slide.iconShadow}`}
                style={{ width: 160, height: 160 }}
              >
                <Icon size={72} color="white" strokeWidth={1.8} />
              </motion.div>

              <motion.div
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="flex flex-col items-center gap-4 text-center"
              >
                <h1
                  className="font-black leading-tight whitespace-pre-line"
                  style={{ fontSize: 38, color: '#1A1A3E', letterSpacing: '-0.5px' }}
                >
                  {slide.title}
                </h1>
                <p
                  className="leading-relaxed whitespace-pre-line"
                  style={{ fontSize: 18, color: '#6B7399', fontWeight: 400 }}
                >
                  {slide.description}
                </p>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div
          className="absolute bottom-0 left-0 right-0 flex flex-col items-center gap-4 px-8 pt-4"
          style={{ paddingBottom: 'calc(36px + env(safe-area-inset-bottom))' }}
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === current ? 28 : 8,
                  height: 8,
                  background: i === current ? '#3B5BDB' : '#C5CAE9',
                }}
              />
            ))}
          </div>

          <div className="flex items-center justify-center gap-3">
            {!isFirst && (
              <button
                onClick={prev}
                className="flex items-center justify-center rounded-full flex-shrink-0"
                style={{ width: 56, height: 56, background: '#E8EAF6' }}
              >
                <ChevronLeft size={22} color="#3B5BDB" strokeWidth={2.5} />
              </button>
            )}

            <button
              onClick={isLast ? () => router.push('/morning') : next}
              className="flex items-center justify-center gap-1 rounded-full"
              style={{
                width: 220,
                height: 56,
                background: '#3B5BDB',
                color: 'white',
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              {isLast ? '시작하기' : (
                <>
                  다음
                  <ChevronRight size={20} strokeWidth={2.5} />
                </>
              )}
            </button>
          </div>

          <button
            onClick={!isLast ? () => goTo(slides.length - 1) : undefined}
            style={{
              color: '#9DA3C8',
              fontSize: 15,
              fontWeight: 500,
              visibility: isLast ? 'hidden' : 'visible',
            }}
          >
            건너뛰기
          </button>
        </div>
      </div>
    </div>
  )
}

'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'motion/react'
import { Home, ShoppingBasket, BarChart2, Menu, TrendingUp, Package, Layers, Search, AlertTriangle, Archive, Sparkles } from 'lucide-react'

const navItems = [
  { icon: TrendingUp,     label: '트렌드', href: '/main' },
  { icon: ShoppingBasket, label: '식자재', href: '/ingredients' },
  { icon: Home,           label: '',       center: true, href: '/morning' },
  { icon: BarChart2,      label: '매출',   href: '/sales' },
  { icon: Menu,           label: '메뉴',   href: '#' },
]

export default function Ingredients() {
  const router = useRouter()
  const [appHeight, setAppHeight] = useState('100dvh')
  const [activeCategory, setActiveCategory] = useState('버터')
  const activeIndex = 1

  useEffect(() => {
    const update = () => {
      const h = window.visualViewport?.height ?? window.innerHeight
      setAppHeight(`${h}px`)
    }
    update()
    window.visualViewport?.addEventListener('resize', update)
    window.addEventListener('resize', update)
    return () => {
      window.visualViewport?.removeEventListener('resize', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="flex min-h-screen items-center justify-center sm:bg-gray-200">
      <div
        className="relative flex w-full flex-col overflow-hidden bg-[#F8FAFD] sm:h-[844px] sm:w-[390px] sm:rounded-[40px] sm:shadow-2xl"
        style={{ height: appHeight }}
      >
        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto">

          {/* Header */}
          <div style={{ padding: '56px 20px 16px' }}>
            {/* 타이틀 행 */}
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 20 }}>
              <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#111827', letterSpacing: '-0.03em', lineHeight: 1.2 }}>
                식자재<br />동향 브리핑
              </h1>
              <span style={{ fontSize: '0.78rem', color: '#9CA3AF', fontWeight: 500, paddingBottom: 4 }}>실시간 식자재 가격</span>
            </div>

            {/* 주요 품목 위기 지수 카드 */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              style={{ background: '#fff', borderRadius: 20, padding: '18px 18px', marginBottom: 20, boxShadow: '0 2px 12px rgba(59,91,219,0.07)' }}
            >
              {/* 섹션 헤더 */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <div style={{ width: 34, height: 34, borderRadius: 999, background: '#3B5BDB', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <TrendingUp size={18} color="#fff" strokeWidth={2.2} />
                </div>
                <span style={{ fontSize: '1rem', fontWeight: 800, color: '#111827' }}>주요 품목 위기 지수</span>
              </div>

              {/* 아이템 목록 */}
              {[
                { icon: Package, name: '일회용기', sub: '수급 불안정 예상', level: '주의' },
                { icon: Layers,  name: '버터',    sub: '가격 상승 전조',  level: '주의' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, paddingTop: i > 0 ? 14 : 0, borderTop: i > 0 ? '1px solid #F3F4F6' : 'none' }}>
                  <div style={{ width: 42, height: 42, borderRadius: 12, background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <item.icon size={20} color="#6B7280" strokeWidth={1.8} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '0.92rem', fontWeight: 700, color: '#111827', marginBottom: 2 }}>{item.name}</p>
                    <p style={{ fontSize: '0.76rem', color: '#9CA3AF' }}>{item.sub}</p>
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#F97316', background: '#FFF7ED', borderRadius: 999, padding: '5px 12px', flexShrink: 0 }}>
                    {item.level}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* 검색바 */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#F3F4F6', borderRadius: 14, padding: '12px 16px', marginBottom: 14 }}>
              <Search size={18} color="#9CA3AF" strokeWidth={2} />
              <span style={{ fontSize: '0.88rem', color: '#9CA3AF' }}>식자재 검색 (예: 배추, 양파, 돼지고기)</span>
            </div>

            {/* 태그 칩 */}
            <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4, scrollbarWidth: 'none' }}>
              {['버터', '딸기', '아몬드', '우유', '계란', '용기'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveCategory(tag)}
                  style={{
                    flexShrink: 0,
                    padding: '8px 18px',
                    borderRadius: 999,
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    background: activeCategory === tag ? '#1F2937' : '#F3F4F6',
                    color: activeCategory === tag ? '#fff' : '#374151',
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* 가격 추이 카드 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            style={{ marginLeft: 20, marginRight: 20, marginBottom: 20, background: '#fff', borderRadius: 20, padding: '20px 20px 16px', boxShadow: '0 2px 16px rgba(59,91,219,0.08)', border: '1px solid #EEF2FF' }}
          >
            {/* 카드 헤더 */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 4 }}>
              <div>
                <p style={{ fontSize: '1.05rem', fontWeight: 800, color: '#111827', marginBottom: 4 }}>버터 가격 추이</p>
                <p style={{ fontSize: '0.78rem', color: '#9CA3AF' }}>서울우유 버터 (450g)</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '1.3rem', fontWeight: 800, color: '#1E3A8A' }}>₩12,397</p>
                <p style={{ fontSize: '0.78rem', fontWeight: 700, color: '#3B5BDB' }}>↗ +14.2%</p>
              </div>
            </div>

            {/* SVG 차트 */}
            <div style={{ marginTop: 16, marginBottom: 8 }}>
              <svg viewBox="0 0 320 120" width="100%" style={{ overflow: 'visible' }}>
                {/* 그리드 라인 */}
                {[0,1,2,3].map(i => (
                  <line key={i} x1="0" y1={i*30+10} x2="320" y2={i*30+10} stroke="#F3F4F6" strokeWidth="1" />
                ))}
                {/* 그라디언트 */}
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B5BDB" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#3B5BDB" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* 면적 채우기 */}
                <path
                  d="M 0,82 C 20,88 38,96 53,92 C 68,88 80,68 107,66 C 134,64 145,72 160,70 C 175,68 190,58 213,56 C 236,54 252,44 267,38 C 282,32 300,24 320,20 L 320,110 L 0,110 Z"
                  fill="url(#areaGrad)"
                />
                {/* 라인 */}
                <path
                  d="M 0,82 C 20,88 38,96 53,92 C 68,88 80,68 107,66 C 134,64 145,72 160,70 C 175,68 190,58 213,56 C 236,54 252,44 267,38 C 282,32 300,24 320,20"
                  fill="none"
                  stroke="#1E3A8A"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* 마지막 점 (현재) */}
                <circle cx="320" cy="20" r="5" fill="#9CA3AF" stroke="#fff" strokeWidth="2" />
              </svg>

              {/* X축 레이블 */}
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 4 }}>
                {['9월','10월','11월','12월','1월','2월','현재'].map(m => (
                  <span key={m} style={{ fontSize: '0.68rem', color: '#9CA3AF' }}>{m}</span>
                ))}
              </div>
            </div>

            {/* 범례 */}
            <div style={{ display: 'flex', gap: 16, marginBottom: 14, marginTop: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 10, height: 10, borderRadius: 999, background: '#1E3A8A' }} />
                <span style={{ fontSize: '0.75rem', color: '#374151' }}>지난 6개월 추이</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 10, height: 10, borderRadius: 999, background: '#9CA3AF' }} />
                <span style={{ fontSize: '0.75rem', color: '#374151' }}>AI 예측 가격</span>
              </div>
            </div>

            {/* 경고 배너 */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, background: '#FFF7ED', borderRadius: 12, padding: '12px 14px' }}>
              <AlertTriangle size={18} color="#F97316" strokeWidth={2} style={{ flexShrink: 0, marginTop: 1 }} />
              <div>
                <p style={{ fontSize: '0.85rem', fontWeight: 700, color: '#111827', marginBottom: 3 }}>가격 상승 예상</p>
                <p style={{ fontSize: '0.76rem', color: '#9CA3AF', lineHeight: 1.5 }}>
                  2026년 4월 유럽 버터 가격이 다시 톤당<br />4,000유로 수준으로 회복되었다는 보도
                </p>
              </div>
            </div>
          </motion.div>

          {/* AI 리포트 카드 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            style={{ marginLeft: 20, marginRight: 20, marginBottom: 16, background: '#EEF2FF', borderRadius: 20, padding: '20px 20px' }}
          >
            {/* 카드 헤더 */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <div style={{ width: 30, height: 30, borderRadius: 999, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Sparkles size={15} color="#3B5BDB" strokeWidth={2} />
              </div>
              <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#111827' }}>AI 리포트</span>
            </div>

            <p style={{ fontSize: '0.72rem', color: '#6B7280', fontWeight: 600, marginBottom: 4 }}>Weekly Forecast</p>
            <p style={{ fontSize: '1.05rem', fontWeight: 800, color: '#111827', marginBottom: 12 }}>버터 가격 주간 전망</p>

            <p style={{ fontSize: '0.82rem', color: '#3B5BDB', lineHeight: 1.7, marginBottom: 16, textDecoration: 'underline', textDecorationColor: '#93C5FD' }}>
              2026년 4월 초 유럽 버터 가격이 다시 톤당 4,000유로 수준으로 회복됐다는 시장 보도. 유럽 버터 가격 반등, 미국 버터 재고 5년래 저점, 수요 및 수출로 인하 공급 압박이 함께 확인됐다. 중간에 가격 조정 뉴스도 있었지만 전체적으로는 공급 부족 시호가 더 강해 무역 버터 가격도 다기적으로 상승 압력 우세
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <span style={{ fontSize: '0.65rem', fontWeight: 800, color: '#374151', letterSpacing: '0.05em', background: '#E0E7FF', borderRadius: 4, padding: '3px 7px' }}>MARKET ALERT</span>
              <span style={{ fontSize: '0.75rem', color: '#9CA3AF' }}>2024.04.09 업데이트</span>
            </div>

            <button style={{ width: '100%', padding: '13px', borderRadius: 12, background: '#fff', color: '#3B5BDB', fontSize: '0.9rem', fontWeight: 700, border: 'none' }}>
              지금 즉시 발주하기
            </button>
          </motion.div>

          {/* 스마트 재고 알림 카드 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            style={{ marginLeft: 20, marginRight: 20, marginBottom: 24, background: '#F5F0E8', borderRadius: 20, padding: '20px 20px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <p style={{ fontSize: '1.05rem', fontWeight: 800, color: '#111827' }}>스마트 재고 알림</p>
              <Archive size={20} color="#9CA3AF" strokeWidth={1.8} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
              {[
                { dot: '#EF4444', icon: '▲', name: '무염 버터 (재고 부족)', sub: '잔여 1.2kg (내일 소진 예상)', dotBg: '#FEE2E2' },
                { dot: '#D97706', icon: '●', name: '냉동 새우 (충분)',      sub: '잔여 15.0kg (8일분 확보)',   dotBg: '#FEF3C7' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, background: '#fff', borderRadius: 14, padding: '12px 14px' }}>
                  <div style={{ width: 36, height: 36, borderRadius: 999, background: item.dotBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ fontSize: '0.7rem', color: item.dot, fontWeight: 900 }}>{item.icon}</span>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.88rem', fontWeight: 700, color: '#111827', marginBottom: 2 }}>{item.name}</p>
                    <p style={{ fontSize: '0.74rem', color: '#9CA3AF' }}>{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <button style={{ width: '100%', padding: '13px', borderRadius: 12, background: '#fff', color: '#374151', fontSize: '0.88rem', fontWeight: 700, border: 'none' }}>
              전체 재고 현황 보기
            </button>
          </motion.div>

        </div>

        {/* Bottom Nav */}
        <div style={{
          flexShrink: 0,
          background: '#fff',
          borderTop: '1px solid #F0F2FF',
          paddingTop: 12,
          paddingBottom: 'calc(24px + env(safe-area-inset-bottom))',
          display: 'flex', alignItems: 'center', justifyContent: 'space-around',
        }}>
          {navItems.map((item, i) =>
            item.center ? (
              <button key={i} onClick={() => item.href && router.push(item.href)} style={{ width: 52, height: 52, borderRadius: 16, background: '#1E3A8A', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: -10, border: 'none' }}>
                <item.icon size={24} color="#fff" strokeWidth={2} />
              </button>
            ) : (
              <button key={i} onClick={() => item.href && item.href !== '#' && router.push(item.href)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <item.icon size={22} color={i === activeIndex ? '#1E3A8A' : '#94A3B8'} strokeWidth={2} />
                {item.label && <span style={{ fontSize: '0.65rem', fontWeight: 600, color: i === activeIndex ? '#1E3A8A' : '#94A3B8' }}>{item.label}</span>}
              </button>
            )
          )}
        </div>

      </div>
    </div>
  )
}

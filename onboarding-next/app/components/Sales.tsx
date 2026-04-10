'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'motion/react'
import { Home, ShoppingBasket, BarChart2, Menu, CreditCard, Bike, Receipt, AlertTriangle, TrendingUp, Sparkles } from 'lucide-react'

const navItems = [
  { icon: TrendingUp,     label: '트렌드', href: '/main' },
  { icon: ShoppingBasket, label: '식자재', href: '/ingredients' },
  { icon: Home,           label: '',       center: true, href: '/morning' },
  { icon: BarChart2,      label: '매출',   href: '/sales' },
  { icon: Menu,           label: '메뉴',   href: '#' },
]

const activeIndex = 3

function ProgressBar({ pct, color = '#1E3A8A' }: { pct: number; color?: string }) {
  return (
    <div style={{ flex: 1, height: 8, background: '#E5E7EB', borderRadius: 999, overflow: 'hidden' }}>
      <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 999 }} />
    </div>
  )
}

export default function Sales() {
  const router = useRouter()
  const [appHeight, setAppHeight] = useState('100dvh')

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

          {/* 헤더 */}
          <div style={{ padding: '56px 20px 16px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#111827', letterSpacing: '-0.03em', lineHeight: 1.2 }}>
              통합 매출<br />요약
            </h1>
            <span style={{ fontSize: '0.78rem', color: '#9CA3AF', fontWeight: 500, paddingBottom: 4 }}>최근 24시간 기준</span>
          </div>

          {/* 오늘 매출 카드 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            style={{ margin: '0 20px 16px', background: '#fff', borderRadius: 20, padding: '20px', border: '1.5px dashed #BFDBFE' }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
              <div style={{ width: 44, height: 44, borderRadius: 14, background: '#EEF2FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CreditCard size={22} color="#3B5BDB" strokeWidth={1.8} />
              </div>
              <span style={{ fontSize: '1.2rem', color: '#9CA3AF', letterSpacing: 2 }}>···</span>
            </div>

            <p style={{ fontSize: '0.8rem', color: '#6B7280', marginBottom: 6 }}>오늘 매출</p>
            <p style={{ fontSize: '1.8rem', fontWeight: 800, color: '#111827', letterSpacing: '-0.03em', marginBottom: 6 }}>₩24,850,000</p>
            <p style={{ fontSize: '0.88rem', fontWeight: 700, color: '#16A34A', marginBottom: 14 }}>↗ 12.4%</p>

            <div style={{ display: 'flex', gap: 8 }}>
              {['POS 60%', '배달 40%'].map(tag => (
                <span key={tag} style={{ fontSize: '0.78rem', fontWeight: 600, color: '#374151', background: '#F3F4F6', borderRadius: 999, padding: '5px 12px' }}>
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* 예상 순수익 카드 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            style={{ margin: '0 20px 24px', background: '#fff', borderRadius: 20, padding: '20px', border: '1.5px dashed #BFDBFE' }}
          >
            {/* 실시간 분석 뱃지 */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#DCFCE7', borderRadius: 999, padding: '5px 12px', marginBottom: 14 }}>
              <div style={{ width: 7, height: 7, borderRadius: 999, background: '#16A34A' }} />
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#16A34A' }}>실시간 분석</span>
            </div>

            <p style={{ fontSize: '0.8rem', color: '#6B7280', marginBottom: 6 }}>이번달 예상 순수익</p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
              <p style={{ fontSize: '2rem', fontWeight: 800, color: '#111827', letterSpacing: '-0.03em' }}>₩450,000</p>
              <p style={{ fontSize: '0.88rem', fontWeight: 700, color: '#16A34A' }}>↗12.4%</p>
            </div>

            {/* 매출 섹션 */}
            <p style={{ fontSize: '0.8rem', fontWeight: 700, color: '#374151', marginBottom: 12 }}>매출</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 20 }}>
              {[
                { icon: Receipt, label: '매장 POS',   amount: '₩2,450,000', note: null,       pct: 62, color: '#1E3A8A' },
                { icon: Bike,    label: '배달의민족',  amount: '₩1,392,000', note: '15일 입금 예정', pct: 36, color: '#3B5BDB' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 12, background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <item.icon size={19} color="#374151" strokeWidth={1.8} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                      <p style={{ fontSize: '0.82rem', fontWeight: 600, color: '#374151' }}>{item.label}</p>
                      {item.note && <span style={{ fontSize: '0.7rem', fontWeight: 600, color: '#3B5BDB' }}>{item.note}</span>}
                    </div>
                    <p style={{ fontSize: '0.88rem', fontWeight: 700, color: '#111827', marginBottom: 6 }}>{item.amount}</p>
                    <ProgressBar pct={item.pct} color={item.color} />
                  </div>
                </div>
              ))}
            </div>

            {/* 지출 섹션 */}
            <p style={{ fontSize: '0.8rem', fontWeight: 700, color: '#374151', marginBottom: 12 }}>지출</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 20 }}>
              {[
                { icon: Receipt, label: '임대료',   amount: '₩2,450,000', pct: 78, color: '#1E3A8A' },
                { icon: Bike,    label: '대출 이자', amount: '₩1,392,000', pct: 32, color: '#3B5BDB' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 12, background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <item.icon size={19} color="#374151" strokeWidth={1.8} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: 3 }}>{item.label}</p>
                    <p style={{ fontSize: '0.88rem', fontWeight: 700, color: '#111827', marginBottom: 6 }}>{item.amount}</p>
                    <ProgressBar pct={item.pct} color={item.color} />
                  </div>
                </div>
              ))}
            </div>

            <button style={{ width: '100%', padding: '14px', borderRadius: 14, background: '#F3F4F6', color: '#374151', fontSize: '0.9rem', fontWeight: 700, border: 'none' }}>
              상세 내역 보기
            </button>
          </motion.div>

          {/* 현금 흐름 및 예측 카드 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            style={{ margin: '0 20px 16px', background: '#F8FAFD', borderRadius: 20, padding: '20px' }}
          >
            <p style={{ fontSize: '1.05rem', fontWeight: 800, color: '#111827', marginBottom: 4 }}>현금 흐름 및 예측</p>
            <p style={{ fontSize: '0.76rem', color: '#9CA3AF', marginBottom: 12 }}>향후 6개월간의 자금 유동성 시뮬레이션</p>

            {/* 범례 */}
            <div style={{ display: 'flex', gap: 16, marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 9, height: 9, borderRadius: 999, background: '#1E3A8A' }} />
                <span style={{ fontSize: '0.74rem', color: '#374151' }}>실지출 매출</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 9, height: 9, borderRadius: 999, background: '#93C5FD' }} />
                <span style={{ fontSize: '0.74rem', color: '#374151' }}>AI 예측 흐름</span>
              </div>
            </div>

            {/* SVG 차트 */}
            <div style={{ background: '#fff', borderRadius: 14, padding: '16px 12px 10px', marginBottom: 14 }}>
              <svg viewBox="0 0 320 110" width="100%" style={{ overflow: 'visible' }}>
                <defs>
                  <linearGradient id="pinkGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FCA5A5" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#FCA5A5" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* 그리드 */}
                {[20,50,80].map(y => (
                  <line key={y} x1="0" y1={y} x2="320" y2={y} stroke="#F3F4F6" strokeWidth="1" />
                ))}
                {/* AI 예측 영역 채우기 (4월~7월) */}
                <path
                  d="M 160,60 C 178,52 198,46 213,50 C 228,54 248,68 266,78 C 284,88 305,94 320,97 L 320,100 L 160,100 Z"
                  fill="url(#pinkGrad)"
                />
                {/* 실지출 라인 (1월~4월) */}
                <path
                  d="M 0,82 C 18,86 36,89 53,86 C 70,83 85,76 106,72 C 127,68 145,63 160,60"
                  fill="none" stroke="#1E3A8A" strokeWidth="2.2" strokeLinecap="round"
                />
                {/* AI 예측 점선 (4월~7월) */}
                <path
                  d="M 160,60 C 178,52 198,46 213,50 C 228,54 248,68 266,78 C 284,88 305,94 320,97"
                  fill="none" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round"
                  strokeDasharray="5 4"
                />
                {/* 4월 마커 */}
                <rect x="148" y="48" width="26" height="14" rx="3" fill="#1F2937" />
                <text x="161" y="58.5" textAnchor="middle" fill="white" fontSize="7" fontWeight="700">4월</text>
                <circle cx="160" cy="60" r="4" fill="#3B5BDB" stroke="#fff" strokeWidth="2" />
              </svg>

              {/* X축 */}
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 4 }}>
                {['1월','2월','3월','4월','5월','6월','7월'].map(m => (
                  <span key={m} style={{ fontSize: '0.68rem', color: m === '4월' ? '#111827' : '#9CA3AF', fontWeight: m === '4월' ? 700 : 400 }}>{m}</span>
                ))}
              </div>
            </div>

            {/* 경고 배너 */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, background: '#FEF2F2', borderRadius: 12, padding: '12px 14px' }}>
              <AlertTriangle size={18} color="#EF4444" strokeWidth={2} style={{ flexShrink: 0, marginTop: 1 }} />
              <div>
                <p style={{ fontSize: '0.85rem', fontWeight: 800, color: '#EF4444', marginBottom: 4 }}>현금 부족 경고! (6월 말)</p>
                <p style={{ fontSize: '0.76rem', color: '#6B7280', lineHeight: 1.6 }}>
                  식재료비 변동으로 인해 6월 24일경<br />현금 보유액이 위험 수준으로 낮아질 수 있습니다.
                </p>
              </div>
            </div>
          </motion.div>

          {/* 유동성 솔루션 카드 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            style={{ margin: '0 20px 24px', background: '#172554', borderRadius: 20, padding: '24px 20px' }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.12)', borderRadius: 999, padding: '5px 12px', marginBottom: 18 }}>
              <Sparkles size={12} color="#E2E8F0" strokeWidth={2} />
              <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#E2E8F0', letterSpacing: '0.08em' }}>SOLUTION</span>
            </div>

            <p style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff', lineHeight: 1.4, letterSpacing: '-0.02em', marginBottom: 14 }}>
              유동성 확보를 위한<br />맞춤형 금융 솔루션
            </p>

            <p style={{ fontSize: '0.85rem', color: '#94A3B8', lineHeight: 1.7, marginBottom: 24 }}>
              예상되는 자금 부족을 방지하기 위해 저금리 브릿지론 혹은 정산금 선지급 서비스를 추천합니다.
            </p>

            <button style={{ width: '100%', padding: '16px', borderRadius: 999, background: '#86EFAC', color: '#14532D', fontSize: '0.95rem', fontWeight: 800, border: 'none' }}>
              AI 금융 솔루션 확인하기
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

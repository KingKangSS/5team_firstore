'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'motion/react'
import { Home, ShoppingBasket, Sparkles, BarChart2, Menu, Pause, RotateCcw, RotateCw, Sun, MapPin, Construction, TrendingUp, CreditCard, FileText, AlertTriangle } from 'lucide-react'

const navItems = [
  { icon: TrendingUp, label: '트렌드', href: '/main' },
  { icon: ShoppingBasket, label: '식자재', href: '/ingredients' },
  { icon: Home, label: '', center: true, href: '/morning' },
  { icon: BarChart2, label: '매출', href: '/sales' },
  { icon: Menu, label: '메뉴', href: '#' },
]

const BAR_COUNT = 28
const barHeights = Array.from({ length: BAR_COUNT }, (_, i) => {
  const base = [18, 28, 38, 52, 42, 32, 22, 44, 58, 48, 34, 24, 40, 56, 46, 36, 26, 48, 62, 50, 38, 28, 42, 56, 44, 32, 22, 36]
  return base[i] ?? 30
})

function SoundBar({ height, index }: { height: number; index: number }) {
  const isGreen = index % 3 !== 2
  return (
    <motion.div
      style={{
        width: 4,
        borderRadius: 999,
        background: isGreen ? '#4ADE80' : '#374151',
        flexShrink: 0,
      }}
      animate={{ height: [height * 0.5, height, height * 0.65, height * 0.85, height * 0.5] }}
      transition={{
        duration: 1.4 + (index % 5) * 0.18,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: index * 0.04,
      }}
    />
  )
}

export default function MorningBriefing() {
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
          <div style={{ padding: '60px 20px 20px' }}>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#111827', letterSpacing: '-0.04em', marginBottom: 6 }}>
                좋은 아침입니다, 사장님!
              </h1>
              <p style={{ fontSize: '0.95rem', color: '#6B7280', fontWeight: 400 }}>오늘의 매장 현황을 확인해보세요.</p>
            </motion.div>
          </div>

          {/* Daily AI Voice 카드 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            style={{ margin: '0 20px 24px', background: '#1A2744', borderRadius: 24, padding: '22px 22px 24px' }}
          >
            {/* 상단 */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 18 }}>
              <div>
                <p style={{ fontSize: '0.68rem', fontWeight: 800, color: '#4ADE80', letterSpacing: '0.1em', marginBottom: 6 }}>DAILY AI VOICE</p>
                <p style={{ fontSize: '1.3rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em' }}>오늘의 오픈 브리핑</p>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.12)', borderRadius: 999, padding: '4px 10px' }}>
                <span style={{ fontSize: '0.62rem', fontWeight: 700, color: '#CBD5E1', letterSpacing: '0.08em' }}>LIVE FEED</span>
              </div>
            </div>

            {/* 사운드 웨이브 */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 3, height: 72, marginBottom: 22 }}>
              {barHeights.map((h, i) => (
                <SoundBar key={i} height={h} index={i} />
              ))}
            </div>

            {/* 컨트롤 */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 32 }}>
              <button style={{ background: 'none', border: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                <RotateCcw size={26} color="#94A3B8" strokeWidth={1.8} />
                <span style={{ fontSize: '0.6rem', color: '#94A3B8', fontWeight: 700 }}>10</span>
              </button>
              <div style={{ width: 60, height: 60, borderRadius: 999, background: '#4ADE80', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Pause size={24} color="#14532D" strokeWidth={2.5} fill="#14532D" />
              </div>
              <button style={{ background: 'none', border: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                <RotateCw size={26} color="#94A3B8" strokeWidth={1.8} />
                <span style={{ fontSize: '0.6rem', color: '#94A3B8', fontWeight: 700 }}>30</span>
              </button>
            </div>
          </motion.div>

          {/* Weather Impact */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            style={{ padding: '0 24px 28px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#9CA3AF', letterSpacing: '0.1em' }}>WEATHER IMPACT</span>
              <Sun size={26} color="#FBBF24" strokeWidth={2} fill="#FDE68A" />
            </div>
            <p style={{ fontSize: '3rem', fontWeight: 900, color: '#111827', letterSpacing: '-0.04em', lineHeight: 1, marginBottom: 8 }}>24°C</p>
            <p style={{ fontSize: '0.9rem', color: '#6B7280' }}>맑음, 시원한 음료 수요 증가 예상</p>
          </motion.div>

          {/* 로컬 이슈 브리핑 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            style={{ margin: '0 20px 24px', background: '#fff', borderRadius: 20, padding: '20px', boxShadow: '0 2px 16px rgba(59,91,219,0.07)' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <MapPin size={18} color="#EF4444" strokeWidth={2} fill="#FEE2E2" />
              <p style={{ fontSize: '1rem', fontWeight: 800, color: '#111827' }}>로컬 이슈 브리핑</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                {
                  icon: Construction,
                  iconColor: '#16A34A',
                  iconBg: '#DCFCE7',
                  text: '매장 앞 중앙로 도로 공사가 오전 11시부터 시작됩니다. 배달 라이너 진입로가 남측 골목으로 우회 안내될 예정입니다.',
                },
                {
                  icon: TrendingUp,
                  iconColor: '#16A34A',
                  iconBg: '#DCFCE7',
                  text: '오늘 오후 2시 인근 아트센터 전시 오프닝으로 인해 3040 여성 고객의 유입이 평소보다 25% 증가할 것으로 예상됩니다.',
                },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, background: '#F9FAFB', borderRadius: 14, padding: '14px 14px' }}>
                  <div style={{ width: 34, height: 34, borderRadius: 10, background: item.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                    <item.icon size={17} color={item.iconColor} strokeWidth={2} />
                  </div>
                  <p style={{ fontSize: '0.82rem', color: '#374151', lineHeight: 1.65 }}>{item.text}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 실시간 분석 카드 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.26 }}
            style={{ margin: '0 20px 16px', background: '#fff', borderRadius: 20, padding: '20px', boxShadow: '0 2px 16px rgba(59,91,219,0.07)' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#DCFCE7', borderRadius: 999, padding: '5px 12px' }}>
                <div style={{ width: 7, height: 7, borderRadius: 999, background: '#16A34A' }} />
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#16A34A' }}>실시간 분석</span>
              </div>
              <span style={{ fontSize: '1.1rem', color: '#9CA3AF', letterSpacing: 2 }}>···</span>
            </div>
            <p style={{ fontSize: '0.78rem', color: '#6B7280', marginBottom: 6 }}>오늘 예상 순수익</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <p style={{ fontSize: '1.8rem', fontWeight: 800, color: '#111827', letterSpacing: '-0.03em' }}>₩1,450,000</p>
              <p style={{ fontSize: '0.88rem', fontWeight: 700, color: '#16A34A' }}>↗12.4%</p>
            </div>
            <div style={{ height: 1, background: '#F3F4F6', marginBottom: 16 }} />
            <div style={{ display: 'flex' }}>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '0.75rem', color: '#9CA3AF', marginBottom: 4 }}>방문객 수</p>
                <p style={{ fontSize: '1.1rem', fontWeight: 800, color: '#111827' }}>142명</p>
              </div>
              <div style={{ width: 1, background: '#F3F4F6' }} />
              <div style={{ flex: 1, paddingLeft: 20 }}>
                <p style={{ fontSize: '0.75rem', color: '#9CA3AF', marginBottom: 4 }}>객단가</p>
                <p style={{ fontSize: '1.1rem', fontWeight: 800, color: '#111827' }}>₩10,211</p>
              </div>
            </div>
          </motion.div>

          {/* AI 인사이트 카드 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            style={{ margin: '0 20px 16px', background: '#EEF2FF', borderRadius: 20, padding: '20px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 999, background: '#3B5BDB', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Sparkles size={17} color="#fff" strokeWidth={2} />
              </div>
              <p style={{ fontSize: '0.95rem', fontWeight: 800, color: '#111827' }}>AI 인사이트</p>
            </div>
            <p style={{ fontSize: '0.88rem', color: '#374151', lineHeight: 1.7 }}>
              &ldquo;지난주 대비 순이익이 <span style={{ color: '#16A34A', fontWeight: 700 }}>12% 상승</span>했습니다! 배달 플랫폼 프로모션 효율이 매우 좋습니다.&rdquo;
            </p>
          </motion.div>

          {/* 추천 알림 카드 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.34 }}
            style={{ margin: '0 20px 24px', background: '#fff', borderRadius: 20, padding: '20px', boxShadow: '0 2px 16px rgba(59,91,219,0.07)' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <div style={{ width: 30, height: 30, borderRadius: 999, background: '#DCFCE7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Sparkles size={14} color="#16A34A" strokeWidth={2} />
              </div>
              <div>
                <p style={{ fontSize: '0.65rem', fontWeight: 700, color: '#16A34A' }}>추천 알림</p>
                <p style={{ fontSize: '0.78rem', fontWeight: 700, color: '#374151' }}>최적 구매 타이밍 권고</p>
              </div>
            </div>
            <p style={{ fontSize: '1.1rem', fontWeight: 800, color: '#111827', lineHeight: 1.45, marginBottom: 10 }}>
              &ldquo;양파와 돈육, 이번 주 목요일이 최적기입니다.&rdquo;
            </p>
            <p style={{ fontSize: '0.82rem', color: '#6B7280', lineHeight: 1.65, marginBottom: 16 }}>
              전통적인 수급 패턴과 기상 데이터를 분석한 결과, 약 12.4%의 비용 절감이 예상됩니다.
            </p>
            <button style={{ width: '100%', padding: '13px', borderRadius: 12, background: '#EEF2FF', color: '#3B5BDB', fontSize: '0.9rem', fontWeight: 700, border: 'none' }}>
              구매 전략 보고서 보기
            </button>
          </motion.div>

          {/* 옆 가게 분석 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.38 }}
            style={{ margin: '0 20px 28px' }}
          >
            <p style={{ fontSize: '1.1rem', fontWeight: 800, color: '#111827', marginBottom: 14 }}>옆 가게 분석</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { icon: CreditCard,    iconColor: '#374151', iconBg: '#F3F4F6', title: '매출 추이',        sub: '내 주변 가게들의 매출이 궁금하시다면?' },
                { icon: FileText,      iconColor: '#374151', iconBg: '#F3F4F6', title: '메뉴 비교',        sub: '옆 가게는 어떤 메뉴를 팔까?' },
                { icon: AlertTriangle, iconColor: '#F97316', iconBg: '#FFF7ED', title: '신규 경쟁사 입점 소식', sub: '내 매장 500m 이내에 신규 매장이 ?개 오픈했어요.' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, background: '#fff', borderRadius: 16, padding: '14px 16px', boxShadow: '0 2px 8px rgba(59,91,219,0.05)' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 12, background: item.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <item.icon size={18} color={item.iconColor} strokeWidth={1.8} />
                  </div>
                  <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: 700, color: '#111827', marginBottom: 2 }}>{item.title}</p>
                    <p style={{ fontSize: '0.76rem', color: '#9CA3AF' }}>{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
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
                <item.icon size={22} color="#94A3B8" strokeWidth={2} />
                {item.label && <span style={{ fontSize: '0.65rem', fontWeight: 600, color: '#94A3B8' }}>{item.label}</span>}
              </button>
            )
          )}
        </div>

      </div>
    </div>
  )
}

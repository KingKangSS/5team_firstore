'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'motion/react'
import Image from 'next/image'
import { Bell, Menu, Home, ShoppingBasket, BarChart2, TrendingUp } from 'lucide-react'

const navItems = [
  { icon: TrendingUp,     label: '트렌드', href: '/main' },
  { icon: ShoppingBasket, label: '식자재', href: '/ingredients' },
  { icon: Home,           label: '',       center: true, href: '/morning' },
  { icon: BarChart2,      label: '매출',   href: '/sales' },
  { icon: Menu,           label: '메뉴',   href: '#' },
]

export default function MainApp() {
  const router = useRouter()
  const [navVisible, setNavVisible] = useState(true)
  const [appHeight, setAppHeight] = useState('100dvh')
  const lastScrollY = useRef(0)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const updateHeight = () => {
      const h = window.visualViewport?.height ?? window.innerHeight
      setAppHeight(`${h}px`)
    }
    updateHeight()
    window.visualViewport?.addEventListener('resize', updateHeight)
    window.addEventListener('resize', updateHeight)
    return () => {
      window.visualViewport?.removeEventListener('resize', updateHeight)
      window.removeEventListener('resize', updateHeight)
    }
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const onScroll = () => {
      const current = el.scrollTop
      if (current > lastScrollY.current + 8) {
        setNavVisible(false)
      } else if (current < lastScrollY.current - 8) {
        setNavVisible(true)
      }
      lastScrollY.current = current
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="flex min-h-screen items-center justify-center sm:bg-gray-200">
      <div className="relative flex w-full flex-col overflow-hidden bg-[#F8FAFD] sm:h-[844px] sm:w-[390px] sm:rounded-[40px] sm:shadow-2xl" style={{ height: appHeight }}>

        {/* Scrollable content */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto" style={{ paddingBottom: 20 }}>

          {/* Header */}
          <div style={{ padding: '56px 20px 12px' }}>
            <div className="mb-8 flex items-center justify-between">
              <Menu size={26} color="#111827" strokeWidth={2} />
              <Bell size={26} color="#111827" strokeWidth={2} />
            </div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
              <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#111827', letterSpacing: '-0.04em', marginBottom: 6 }}>
                안녕하세요 username님!
              </h1>
              <p style={{ fontSize: '1rem', fontWeight: 500, color: '#6B7280' }}>오늘도 앞서가게와 함께</p>
            </motion.div>
          </div>

          {/* AI Insight Card */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.1 }} style={{ margin: '20px 20px 0' }}>
            <div className="rounded-[24px] overflow-hidden relative" style={{ background: '#fff', boxShadow: '0 8px 32px rgba(59,91,219,0.14)', padding: '22px 22px 26px' }}>
              <div style={{ position: 'absolute', top: 0, right: 0, width: 170, height: 150, background: 'radial-gradient(circle at top right, #C7D7FF 0%, #E8EEFF 55%, transparent 75%)', borderRadius: '0 24px 0 0', pointerEvents: 'none' }} />
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: '#3B5BDB', borderRadius: 999, padding: '5px 12px', marginBottom: 14, position: 'relative' }}>
                <span style={{ fontSize: '0.68rem', color: '#fff', fontWeight: 700, letterSpacing: '0.06em' }}>✦ AI INSIGHT</span>
              </div>
              <p style={{ fontSize: '1.3rem', fontWeight: 800, color: '#111827', lineHeight: 1.45, letterSpacing: '-0.03em', marginBottom: 20, position: 'relative' }}>
                보랏빛 달콤함에 빠지다,<br />봄을 닮은 &apos;우베(Ube)&apos; 디저트
              </p>
              <p style={{ fontSize: '0.875rem', fontWeight: 700, color: '#374151', marginBottom: 14 }}>📢 추천 포인트!</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  { icon: '✓', title: '최근 키워드 급상승', sub: '최근 일주일간 검색량 20% 증가' },
                  { icon: '🕐', title: '재료값 아직 상승하기 전', sub: '최근 일주일간 재료값 횡보 중' },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                    <div style={{ width: 28, height: 28, borderRadius: 999, border: '2px solid #3B5BDB', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ fontSize: i === 0 ? '0.8rem' : '0.7rem', color: '#3B5BDB', fontWeight: 800 }}>{item.icon}</span>
                    </div>
                    <div>
                      <p style={{ fontSize: '0.9rem', fontWeight: 700, color: '#111827', marginBottom: 2 }}>{item.title}</p>
                      <p style={{ fontSize: '0.78rem', color: '#9CA3AF' }}>{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Trend Menu Card */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.15 }} style={{ margin: '16px 20px 0' }}>
            <div className="rounded-[24px] overflow-hidden bg-white" style={{ boxShadow: '0 8px 32px rgba(59,91,219,0.13)' }}>
              <div style={{ width: '100%', height: 180, overflow: 'hidden', position: 'relative' }}>
                <Image src="/ube.png" alt="우베 & 코코넛 스무디" fill style={{ objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '16px 18px 20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                  <p style={{ fontSize: '1.05rem', fontWeight: 800, color: '#111827' }}>우베 &amp; 코코넛 스무디</p>
                  <span style={{ fontSize: '1.1rem' }}>🔖</span>
                </div>
                <p style={{ fontSize: '0.82rem', color: '#6B7280', lineHeight: 1.6, marginBottom: 14 }}>
                  자연이 만든 영롱한 보라색에 코코넛처럼 부드러운 단맛이 입안 가득! 라이징 스타 &apos;우베&apos;는 어떠세요?
                </p>
                <p style={{ fontSize: '0.78rem', color: '#9CA3AF', marginBottom: 8 }}>핵심 재료 (Key Ingredients)</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
                  {['우베 페이스트', '코코넛 밀크', '바닐라 아이스크림'].map((item, i) => (
                    <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      {i === 0 && <span>🥔</span>}
                      <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#374151' }}>{item}</span>
                      {i < 2 && <span style={{ color: '#D1D5DB', fontSize: '0.7rem' }}>•</span>}
                    </span>
                  ))}
                </div>
                <button style={{ width: '100%', padding: '14px', borderRadius: 999, background: '#1F2937', color: '#fff', fontSize: '0.9rem', fontWeight: 700 }}>
                  레시피 인사이트 보기
                </button>
              </div>
            </div>
          </motion.div>

          {/* SNS 미리보기 */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.2 }} style={{ marginTop: 20 }}>
            <p style={{ fontSize: '1.15rem', fontWeight: 800, color: '#111827', marginBottom: 14, paddingLeft: 20 }}>SNS 미리보기</p>
            <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingLeft: 20, paddingRight: 20, paddingBottom: 4, scrollbarWidth: 'none', WebkitMaskImage: 'linear-gradient(to right, transparent 0px, black 20px, black calc(100% - 20px), transparent 100%)', maskImage: 'linear-gradient(to right, transparent 0px, black 20px, black calc(100% - 20px), transparent 100%)' }}>
              {[
                { img: '/coffee1.jpeg',    caption: '주문율 급상승 1위! 쫀득한 보랏빛 우베 크림 아인슈페너', tags: '#우베슈페너 #아인슈페너맛집 #카페추천' },
                { img: '/coffee2.jpeg',    caption: '인생 케이크 발견! 촉촉하고 달콤한 우베 치즈케이크', tags: '#우베케이크 #치즈케이크 #디저트맛집' },
                { img: '/dujjoncoo.jpeg',  caption: '이번 주 SNS 핫템! 우베 크림 쿠키 샌드위치', tags: '#우베쿠키 #쿠키샌드 #베이커리' },
                { img: '/ubecoffee.jpeg',  caption: '보라빛 아이스크림의 정체는? 우베 소프트아이스크림', tags: '#우베아이스크림 #소프트크림 #여름디저트' },
              ].map((post, i) => (
                <div key={i} style={{ flexShrink: 0, width: 220, height: 400, background: '#fff', borderRadius: 20, overflow: 'hidden', boxShadow: '0 8px 28px rgba(59,91,219,0.13)', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px 10px', flexShrink: 0 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 999, background: '#374151', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ fontSize: '0.7rem', color: '#fff', fontWeight: 700 }}>앞</span>
                    </div>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#111827' }}>앞서가게</span>
                  </div>
                  <div style={{ width: '100%', height: 140, position: 'relative', flexShrink: 0 }}>
                    <Image src={post.img} alt={post.caption} fill style={{ objectFit: 'cover' }} />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', padding: '10px 14px 6px', flexShrink: 0 }}>
                    <span style={{ fontSize: '1.1rem', marginRight: 8 }}>❤️</span>
                    <span style={{ fontSize: '1.1rem', marginRight: 'auto' }}>💬</span>
                    <span style={{ fontSize: '1rem' }}>🔖</span>
                  </div>
                  <div style={{ padding: '0 14px 12px', flex: 1, overflow: 'hidden' }}>
                    <p style={{ fontSize: '0.78rem', fontWeight: 500, color: '#111827', lineHeight: 1.6, marginBottom: 6 }}>{post.caption}</p>
                    <p style={{ fontSize: '0.75rem', color: '#3B5BDB', lineHeight: 1.6 }}>{post.tags}</p>
                  </div>
                  <div style={{ padding: '0 14px 16px', flexShrink: 0 }}>
                    <button style={{ width: '100%', padding: '11px', borderRadius: 999, background: '#1F2937', color: '#fff', fontSize: '0.82rem', fontWeight: 700 }}>
                      포스팅하기
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 마케팅 스튜디오 */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.25 }} style={{ marginTop: 20, marginBottom: 24 }}>
            <p style={{ fontSize: '1.15rem', fontWeight: 800, color: '#111827', paddingLeft: 20, marginBottom: 14 }}>마케팅 스튜디오</p>
            <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingLeft: 20, paddingRight: 20, paddingBottom: 4, scrollbarWidth: 'none', WebkitMaskImage: 'linear-gradient(to right, transparent 0px, black 20px, black calc(100% - 20px), transparent 100%)', maskImage: 'linear-gradient(to right, transparent 0px, black 20px, black calc(100% - 20px), transparent 100%)' }}>
              {[
                { img: '/logos/instagram.jpeg', label: '인스타그램' },
                { img: '/logos/naver.jpeg',     label: '네이버 블로그' },
                { img: '/logos/thred.png',      label: '쓰레드' },
                { img: '/logos/X.png',          label: 'X' },
              ].map((item, i) => (
                <div key={i} style={{ flexShrink: 0, width: 140, background: '#fff', borderRadius: 20, padding: '16px 12px 14px', boxShadow: '0 8px 28px rgba(59,91,219,0.13)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 90, height: 90, borderRadius: 22, overflow: 'hidden', position: 'relative' }}>
                    <Image src={item.img} alt={item.label} fill style={{ objectFit: 'cover' }} />
                  </div>
                  <p style={{ fontSize: '0.85rem', fontWeight: 700, color: '#111827', textAlign: 'center' }}>{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Bottom Nav */}
        <motion.div
          animate={{ y: navVisible ? 0 : 120 }}
          transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          style={{
            flexShrink: 0,
            background: '#fff',
            borderTop: '1px solid #F0F2FF',
            paddingTop: 12, paddingBottom: 'calc(24px + env(safe-area-inset-bottom))',
            display: 'flex', alignItems: 'center', justifyContent: 'space-around',
          }}
        >
          {navItems.map((item, i) =>
            item.center ? (
              <button key={i} onClick={() => item.href && router.push(item.href)} style={{ width: 52, height: 52, borderRadius: 16, background: '#1E3A8A', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: -10, border: 'none' }}>
                <item.icon size={24} color="#fff" strokeWidth={2} />
              </button>
            ) : (
              <button key={i} onClick={() => item.href && item.href !== '#' && router.push(item.href)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <item.icon size={22} color={i === 0 ? '#1E3A8A' : '#94A3B8'} strokeWidth={2} />
                {item.label && <span style={{ fontSize: '0.65rem', fontWeight: 600, color: i === 0 ? '#1E3A8A' : '#94A3B8' }}>{item.label}</span>}
              </button>
            )
          )}
        </motion.div>

      </div>
    </div>
  )
}

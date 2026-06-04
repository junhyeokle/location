'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { useRouter } from 'next/navigation';

const HANBOK_TYPES = [
  {
    title: '전통 한복',
    subtitle: 'Traditional',
    desc: '조선 시대의 미를 그대로 담은\n정통 전통 한복 컬렉션',
    detail: '고급 명주 원단 · 수제 자수 · 전통 문양',
    price: '45,000원~',
    featured: false,
    image: '/images/hanbok/photos/hanbok-traditional.jpg',
  },
  {
    title: '퓨전 한복',
    subtitle: 'Fusion',
    desc: '전통미와 현대적 감각이\n어우러진 세련된 스타일',
    detail: '현대적 실루엣 · 다양한 컬러 · 편안한 착용감',
    price: '38,000원~',
    featured: true,
    image: '/images/hanbok/photos/hanbok-fusion.jpg',
  },
  {
    title: '커플 한복',
    subtitle: 'Couple',
    desc: '둘이 함께 입는\n특별한 순간을 위한 세트',
    detail: '매칭 컬러 · 커플 할인 · 전문 촬영 가이드',
    price: '70,000원~',
    featured: false,
    image: '/images/hanbok/photos/hanbok-couple.jpg',
  },
];

const INFO_ITEMS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
      </svg>
    ),
    label: '대여 시간', value: '3시간 기본', sub: '추가 1시간 / 10,000원',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
    label: '포함 서비스', value: '헤어핀 · 악세서리', sub: '드레스룸 이용 포함',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    label: '운영 시간', value: '10:00 — 18:00', sub: '마감 1시간 전 입실 가능',
  },
];

function HanbokCard({ item, i }: { item: typeof HANBOK_TYPES[0]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -5 }}
      style={{
        border: item.featured ? '1px solid rgba(214,178,94,0.45)' : '1px solid rgba(255,255,255,0.1)',
        borderRadius: '4px',
        cursor: 'pointer',
        width: '100%',
        position: 'relative',
        padding: 'clamp(24px, 3.2vw, 40px)',
        background: item.featured ? 'rgba(214,178,94,0.04)' : 'rgba(0,0,0,0.35)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
        minHeight: '260px',
      }}
    >
      {item.featured && (
        <div style={{ position: 'absolute', top: 'clamp(24px, 3.2vw, 40px)', right: 'clamp(24px, 3.2vw, 40px)', background: 'rgba(214,178,94,0.15)', border: '1px solid rgba(214,178,94,0.3)', borderRadius: '2px', padding: '3px 10px', fontSize: '8px', letterSpacing: '0.22em', color: '#D6B25E' }}>
          POPULAR
        </div>
      )}
      <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '10px', letterSpacing: '0.3em', fontWeight: 300, marginBottom: '9px', textTransform: 'uppercase' }}>{item.subtitle}</p>
      <h3 style={{ color: '#ffffff', fontSize: 'clamp(20px, 2.5vw, 28px)', fontWeight: 200, letterSpacing: '0.12em', marginBottom: '1rem' }}>{item.title}</h3>
      <div style={{ width: '26px', height: '1px', background: item.featured ? 'rgba(214,178,94,0.6)' : 'rgba(255,255,255,0.25)', marginBottom: '1.2rem' }} />
      <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 'clamp(12px, 1.3vw, 13px)', fontWeight: 300, lineHeight: 1.75, letterSpacing: '0.04em', whiteSpace: 'pre-line', marginBottom: '1.1rem' }}>{item.desc}</p>
      <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '11px', fontWeight: 300, letterSpacing: '0.05em', lineHeight: 1.6, marginBottom: '1.6rem' }}>{item.detail}</p>
      <p style={{ color: item.featured ? '#D6B25E' : 'rgba(255,255,255,0.9)', fontSize: 'clamp(15px, 2vw, 20px)', fontWeight: 300, letterSpacing: '0.08em' }}>{item.price}</p>
    </motion.div>
  );
}

export default function HanbokInfoSection() {
  const router = useRouter();
  const sectionRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: '-80px' });
  const infoRef = useRef<HTMLDivElement>(null);
  const infoInView = useInView(infoRef, { once: true, margin: '-60px' });

  return (
    <section
      id="hanbok"
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{
        background: '#070707',
        paddingTop: 'clamp(80px, 11vw, 150px)',
        paddingBottom: 'clamp(100px, 13vw, 180px)',
      }}
    >
      {/* 배경: 사진 3장 나란히 */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex' }}>
        {HANBOK_TYPES.map((item, i) => (
          <div key={i} style={{ position: 'relative', flex: 1 }}>
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="33vw"
              style={{ objectFit: 'cover', objectPosition: 'center' }}
            />
          </div>
        ))}
        {/* 전체 어두운 오버레이 */}
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.78)' }} />
        {/* 상단 페이드 (섹션 위쪽 자연스럽게) */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '120px', background: 'linear-gradient(to bottom, #070707, transparent)' }} />
        {/* 하단 페이드 */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '120px', background: 'linear-gradient(to top, #070707, transparent)' }} />
      </div>

      {/* 상단 골드 라인 */}
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '1px', height: '56px', background: 'linear-gradient(to bottom, transparent, rgba(214,178,94,0.4))' }} />

      {/* 콘텐츠 */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '860px',
          margin: '0 auto',
          padding: '0 clamp(20px, 4vw, 48px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* 헤더 */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{ textAlign: 'center', marginBottom: 'clamp(48px, 7vw, 80px)', width: '100%' }}
        >
          <p style={{ color: '#D6B25E', fontSize: 'clamp(9px, 1.1vw, 11px)', fontWeight: 300, letterSpacing: '0.38em', textTransform: 'uppercase', marginBottom: '1.4rem' }}>
            Collection
          </p>
          <h2 style={{ color: '#ffffff', fontSize: 'clamp(28px, 4.5vw, 58px)', fontWeight: 200, letterSpacing: '0.1em', lineHeight: 1.2 }}>
            이춘섭 명인의<br />
            <span className="text-gold-gradient">한복 컬렉션</span>
          </h2>
        </motion.div>

        {/* 카드 3개 */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '14px',
            width: '100%',
            marginBottom: 'clamp(40px, 6vw, 70px)',
          }}
          className="grid-cols-1 md:grid-cols-3"
        >
          {HANBOK_TYPES.map((item, i) => (
            <HanbokCard key={i} item={item} i={i} />
          ))}
        </div>

        {/* 정보 그리드 */}
        <motion.div
          ref={infoRef}
          initial={{ opacity: 0 }}
          animate={infoInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1px',
            background: 'transparent',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '4px',
            overflow: 'hidden',
            width: '100%',
            marginBottom: 'clamp(40px, 5vw, 60px)',
          }}
        >
          {INFO_ITEMS.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 14 }}
              animate={infoInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{ background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)', padding: 'clamp(22px, 3vw, 36px)', display: 'flex', flexDirection: 'column', gap: '10px' }}
            >
              <div style={{ color: '#D6B25E', marginBottom: '2px' }}>{item.icon}</div>
              <p style={{ color: '#4a4a4a', fontSize: '9px', letterSpacing: '0.22em', fontWeight: 300, textTransform: 'uppercase' }}>{item.label}</p>
              <p style={{ color: '#ffffff', fontSize: 'clamp(13px, 1.8vw, 17px)', fontWeight: 300, letterSpacing: '0.06em' }}>{item.value}</p>
              <p style={{ color: '#3a3a3a', fontSize: '11px', fontWeight: 300, letterSpacing: '0.04em' }}>{item.sub}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* 한복 둘러보기 버튼 */}
        <motion.button
          initial={{ opacity: 0, y: 14 }}
          animate={infoInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.35 }}
          whileHover={{ scale: 1.02, backgroundColor: '#D6B25E', color: '#000' }}
          whileTap={{ scale: 0.97 }}
          onClick={() => router.push('/hanbok')}
          style={{
            background: 'transparent',
            border: '1px solid rgba(214,178,94,0.55)',
            borderRadius: '2px',
            padding: '15px 52px',
            fontSize: '12px',
            fontWeight: 400,
            letterSpacing: '0.25em',
            color: '#D6B25E',
            cursor: 'pointer',
            fontFamily: 'inherit',
            transition: 'all 0.3s ease',
          }}
        >
          한복 둘러보기
        </motion.button>
      </div>
    </section>
  );
}

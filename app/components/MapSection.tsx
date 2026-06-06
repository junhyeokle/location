'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MAP_MARKERS = [
  { id: 0, label: '이춘섭 명인 한복', x: 44, y: 52, walk: '출발점', dist: '시작', accent: true },
  { id: 1, label: '꽃이 피는 한복정원', x: 62, y: 33, walk: '도보 3분', dist: '210m', accent: false },
  { id: 2, label: '등화 산책길', x: 28, y: 36, walk: '도보 2분', dist: '140m', accent: false },
  { id: 3, label: '공방거리', x: 55, y: 68, walk: '도보 4분', dist: '280m', accent: false },
];

const STATS = [
  { number: '800m', label: '총 산책 거리' },
  { number: '약 30분', label: '예상 소요 시간' },
  { number: '4곳', label: '추천 포토존' },
];

const SEASONS = ['봄 벚꽃', '여름 녹음', '가을 단풍', '겨울 설경'];

export default function MapSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const markerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pathRef = useRef<SVGPathElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      if (!section) return;

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=160%',
        pin: true,
        pinSpacing: true,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      });

      tl.fromTo(leftRef.current,
        { opacity: 0, x: -28 },
        { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out' }, 0
      );
      tl.fromTo(rightRef.current,
        { opacity: 0, x: 28 },
        { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out' }, 0.12
      );

      if (pathRef.current) {
        const length = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, { strokeDasharray: length, strokeDashoffset: length });
        tl.to(pathRef.current, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut' }, 0.2);
      }

      markerRefs.current.forEach((el, i) => {
        if (!el) return;
        tl.fromTo(el,
          { scale: 0, opacity: 0, transformOrigin: '50% 100%' },
          { scale: 1, opacity: 1, duration: 0.38, ease: 'back.out(1.8)' },
          0.38 + i * 0.15
        );
      });

      tl.fromTo(statsRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
        0.55
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="map"
      ref={sectionRef}
      className="relative w-full min-h-screen flex items-center overflow-hidden bg-black"
    >
      {/* 배경 사진 */}
      <div className="absolute inset-0">
        <Image
          src="/images/main/map-bg.jpg"
          alt="행궁동 산책 코스"
          fill
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
      </div>

      {/* 어두운 오버레이 */}
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.55)' }} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 90% 90% at 50% 50%, transparent 30%, rgba(0,0,0,0.35) 100%)' }} />

      {/* 상단: 검정 → 투명 */}
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none"
        style={{
          height: 'clamp(70px, 12vh, 140px)',
          background: 'linear-gradient(to bottom, #000000 0%, transparent 100%)',
          zIndex: 20,
        }}
      />

      {/* 하단: 투명 → 검정 */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{
          height: 'clamp(70px, 12vh, 140px)',
          background: 'linear-gradient(to top, #000000 0%, transparent 100%)',
          zIndex: 20,
        }}
      />

      {/* 콘텐츠 */}
      <div
        className="relative w-full mx-auto flex flex-col md:flex-row items-center justify-center gap-12 md:gap-16 px-6 py-24"
        style={{ maxWidth: '1080px', zIndex: 10 }}
      >

        {/* 왼쪽 — 지도 카드 */}
        <div
          ref={leftRef}
          className="flex-shrink-0 flex items-center justify-center"
          style={{ opacity: 0 }}
        >
          <div style={{
            width: 'clamp(280px, 36vw, 460px)',
            height: 'clamp(300px, 42vw, 500px)',
            background: '#e8e3da',
            borderRadius: '8px',
            overflow: 'hidden',
            position: 'relative',
            opacity: 0.72,
            boxShadow: '0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.08)',
          }}>
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 460 500" preserveAspectRatio="xMidYMid slice">
              <rect width="460" height="500" fill="#e8e3da"/>
              <rect x="30" y="40" width="160" height="100" rx="8" fill="rgba(110,155,70,0.18)"/>
              <rect x="260" y="60" width="140" height="80" rx="6" fill="rgba(110,155,70,0.14)"/>
              <rect x="80" y="240" width="100" height="70" rx="5" fill="rgba(110,155,70,0.12)"/>
              {[
                [40,200,52,46],[108,210,40,36],[330,50,58,60],[330,240,64,50],
                [40,360,78,58],[260,340,52,70],[350,360,64,50],[195,430,58,42],
              ].map(([x,y,w,h],i) => (
                <rect key={i} x={x} y={y} width={w} height={h} rx="3" fill="rgba(175,165,150,0.5)" stroke="rgba(155,145,130,0.3)" strokeWidth="0.5"/>
              ))}
              <rect x="185" y="0" width="20" height="500" fill="rgba(255,255,255,0.85)"/>
              <rect x="0" y="175" width="460" height="16" fill="rgba(255,255,255,0.85)"/>
              <rect x="0" y="330" width="460" height="13" fill="rgba(255,255,255,0.75)"/>
              <rect x="280" y="0" width="11" height="500" fill="rgba(255,255,255,0.7)"/>
              <rect x="105" y="0" width="11" height="500" fill="rgba(255,255,255,0.65)"/>
              <path
                ref={pathRef}
                d="M202,258 Q202,220 224,198 Q244,178 264,148 M202,258 Q178,240 158,228 Q136,214 132,185 M202,258 Q214,272 220,296 Q224,318 240,336"
                stroke="rgba(214,178,94,0.9)" strokeWidth="2.8" fill="none"
                strokeLinecap="round" strokeDasharray="5 4"
              />
            </svg>

            {MAP_MARKERS.map((m, i) => (
              <div
                key={m.id}
                ref={(el) => { markerRefs.current[i] = el; }}
                style={{ position: 'absolute', left: `${m.x}%`, top: `${m.y}%`, transform: 'translate(-50%, -100%)', opacity: 0 }}
              >
                <div style={{
                  background: m.accent ? '#1a1a1a' : 'rgba(255,255,255,0.97)',
                  borderRadius: '6px', padding: '6px 10px', marginBottom: '4px',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.16)',
                  border: m.accent ? '1px solid rgba(214,178,94,0.5)' : '1px solid rgba(0,0,0,0.08)',
                  whiteSpace: 'nowrap',
                }}>
                  <p style={{ fontSize: '9px', fontWeight: 700, color: m.accent ? '#D6B25E' : '#1a1a1a', lineHeight: 1.3 }}>{m.label}</p>
                  <p style={{ fontSize: '8px', color: m.accent ? '#aaa' : '#888', lineHeight: 1.4 }}>{m.walk} · {m.dist}</p>
                </div>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <div style={{
                    width: m.accent ? '13px' : '9px', height: m.accent ? '13px' : '9px',
                    borderRadius: '50%',
                    background: m.accent ? '#D6B25E' : '#fff',
                    border: m.accent ? '2px solid rgba(214,178,94,0.35)' : '2px solid #999',
                    boxShadow: m.accent ? '0 0 12px rgba(214,178,94,0.6)' : '0 2px 6px rgba(0,0,0,0.2)',
                  }}/>
                </div>
              </div>
            ))}

            <div style={{ position: 'absolute', top: '12px', left: '12px', background: 'rgba(255,255,255,0.88)', borderRadius: '4px', padding: '5px 10px', backdropFilter: 'blur(4px)' }}>
              <p style={{ fontSize: '9px', fontWeight: 500, color: '#1a1a1a', letterSpacing: '0.1em' }}>행궁동 산책 코스</p>
            </div>
          </div>
        </div>

        {/* 오른쪽 — 텍스트 */}
        <div
          ref={rightRef}
          className="flex-1 text-center md:text-left"
          style={{ opacity: 0, maxWidth: '440px' }}
        >
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 'clamp(9px, 1vw, 11px)', fontWeight: 400, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1.6rem' }}>
            Walking Guide
          </p>

          <h2 style={{ color: '#ffffff', fontSize: 'clamp(24px, 3.8vw, 48px)', fontWeight: 200, letterSpacing: '0.06em', lineHeight: 1.32, marginBottom: '1.2rem' }}>
            어디를 걸어야 할지<br />
            고민하지 마세요.
          </h2>

          <p style={{ color: '#D9D9D9', fontSize: 'clamp(12px, 1.5vw, 16px)', fontWeight: 300, letterSpacing: '0.04em', lineHeight: 1.8, marginBottom: '1.8rem' }}>
            이춘섭 명인 한복이<br />
            가장 아름다운 길을 안내합니다.
          </p>

          {/* 코스 통계 */}
          <div
            ref={statsRef}
            style={{
              display: 'flex', gap: '1px',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '6px', overflow: 'hidden',
              marginBottom: '2rem',
              opacity: 0,
            }}
          >
            {STATS.map((s, i) => (
              <div
                key={i}
                style={{
                  flex: 1, padding: 'clamp(12px, 1.8vw, 18px) clamp(10px, 1.5vw, 16px)',
                  background: i === 1 ? 'rgba(255,255,255,0.05)' : 'transparent',
                  textAlign: 'center',
                  borderRight: i < STATS.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
                }}
              >
                <p style={{ color: '#ffffff', fontSize: 'clamp(16px, 2vw, 22px)', fontWeight: 200, letterSpacing: '0.04em', lineHeight: 1 }}>
                  {s.number}
                </p>
                <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '9px', fontWeight: 300, letterSpacing: '0.12em', marginTop: '5px', lineHeight: 1.3 }}>
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          {/* 계절 태그 */}
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '2rem', justifyContent: 'center' }} className="md:justify-start">
            {SEASONS.map((s, i) => (
              <span key={i} style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.18)',
                borderRadius: '20px',
                padding: '4px 12px',
                fontSize: '10px', fontWeight: 300,
                color: 'rgba(255,255,255,0.65)', letterSpacing: '0.08em',
              }}>
                {s}
              </span>
            ))}
          </div>

          {/* 코스 목록 */}
          <div style={{ borderLeft: '2px solid rgba(214,178,94,0.4)', paddingLeft: '16px', marginBottom: '2.4rem', display: 'inline-block', textAlign: 'left' }}>
            {MAP_MARKERS.map((m, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: i < MAP_MARKERS.length - 1 ? '12px' : 0 }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: m.accent ? '#D6B25E' : 'rgba(255,255,255,0.3)', flexShrink: 0, marginLeft: '-19px' }}/>
                <div>
                  <p style={{ fontSize: '12px', fontWeight: 400, color: '#ffffff', lineHeight: 1.3 }}>{m.label}</p>
                  <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.45)' }}>{m.walk} · {m.dist}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center md:justify-start">
            <motion.button
              whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.1)' }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2 }}
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.18)', borderRadius: '2px',
                padding: '12px 32px',
                fontSize: '11px', fontWeight: 300,
                letterSpacing: '0.22em', color: 'rgba(255,255,255,0.5)',
                cursor: 'pointer', fontFamily: 'inherit',
                transition: 'all 0.3s ease',
              }}
            >
              추천 산책코스 보기
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}

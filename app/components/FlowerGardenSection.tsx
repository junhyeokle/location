'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SPOTS = [
  { num: '01', title: '꽃이 피는 한복정원', sub: '봄꽃이 만개한 행궁 정원' },
  { num: '02', title: '등화 산책길',         sub: '빛으로 물드는 저녁 산책로' },
  { num: '03', title: '계절 포토존',          sub: '사계절마다 다른 표정의 공간' },
];

export default function FlowerGardenSection() {
  const sectionRef    = useRef<HTMLDivElement>(null);
  const darkLayerRef  = useRef<HTMLDivElement>(null);
  const headlineRef   = useRef<HTMLParagraphElement>(null);   // Phase 1: 낮 사진에 먼저 등장
  const contentRef    = useRef<HTMLDivElement>(null);          // Phase 2: 밤 사진 전환과 함께 등장
  const spotsRef      = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      if (!section) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=240%',
          pin: true,
          scrub: 1.6,
        },
      });

      // ── Phase 1: 낮 사진 유지, 헤드라인만 등장 ──
      tl.fromTo(headlineRef.current,
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }, 0.12
      );

      // ── Phase 2: 낮→밤 전환 + 나머지 텍스트/장소 동시 등장 ──
      tl.to(darkLayerRef.current,
        { opacity: 0, duration: 0.65, ease: 'power2.inOut' }, 0.50
      );
      tl.fromTo(contentRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 0.54
      );

      // 장소 목록 순차 등장
      if (spotsRef.current) {
        const rows = spotsRef.current.querySelectorAll('.spot-row');
        tl.fromTo(rows,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.35, stagger: 0.09, ease: 'power3.out' }, 0.66
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="garden"
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-black"
    >
      {/* 레이어 1: 밤 발광 이미지 (항상 아래에 존재) */}
      <div className="absolute inset-0">
        <Image src="/images/main/flower-garden-lit.jpg" alt="등화 꽃밭 야경" fill sizes="100vw" style={{ objectFit: 'cover', objectPosition: 'center 40%' }} />
        <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.28)' }} />
      </div>

      {/* 레이어 2: 낮 이미지 — GSAP 페이드 아웃 (Phase 2에서) */}
      <div ref={darkLayerRef} className="absolute inset-0" style={{ opacity: 1 }}>
        <Image src="/images/main/flower-garden-dark.jpg" alt="한복정원" fill sizes="100vw" style={{ objectFit: 'cover', objectPosition: 'center 40%' }} />
        <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.62)' }} />
      </div>

      {/* 상단 페이드 */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none" style={{ height: '28%', background: 'linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, transparent 100%)', zIndex: 5 }} />
      {/* 비네트 */}
      <div className="absolute inset-0 pointer-events-none z-10" style={{ background: 'radial-gradient(ellipse 85% 85% at 50% 60%, transparent 28%, rgba(0,0,0,0.52) 100%)' }} />
      {/* 하단 페이드 */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none z-10" style={{ height: '30%', background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.75))' }} />

      {/* 텍스트 영역 */}
      <div
        className="absolute left-0 right-0 flex flex-col items-center z-20 px-6"
        style={{ bottom: '16%' }}
      >
        <div className="text-center w-full" style={{ maxWidth: '520px' }}>

          {/* Phase 1: 낮 사진과 함께 먼저 등장 */}
          <p
            ref={headlineRef}
            style={{
              opacity: 0,
              color: '#ffffff',
              fontSize: 'clamp(22px, 3.8vw, 48px)',
              fontWeight: 200,
              letterSpacing: '0.1em',
              lineHeight: 1.4,
              marginBottom: '0.6em',
            }}
          >
            행궁동 곳곳에는
          </p>

          {/* Phase 2: 밤 사진 전환과 함께 등장 */}
          <div ref={contentRef} style={{ opacity: 0 }}>
            <p style={{ color: '#D9D9D9', fontSize: 'clamp(13px, 1.8vw, 20px)', fontWeight: 300, letterSpacing: '0.06em', lineHeight: 1.75, marginBottom: '2.4rem' }}>
              한복과 함께 남길 수 있는<br />특별한 순간들이 있습니다.
            </p>

            {/* 가로 3열 장소 목록 */}
            <div
              ref={spotsRef}
              style={{
                width: '100%',
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                borderTop: '1px solid rgba(255,255,255,0.1)',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              {SPOTS.map((spot, i) => (
                <div
                  key={i}
                  className="spot-row"
                  style={{
                    padding: '20px 16px',
                    borderRight: i < SPOTS.length - 1 ? '1px solid rgba(255,255,255,0.1)' : 'none',
                    opacity: 0,
                    cursor: 'default',
                    textAlign: 'center',
                  }}
                >
                  <span style={{ display: 'block', color: '#D6B25E', fontSize: '10px', fontWeight: 300, letterSpacing: '0.22em', marginBottom: '10px' }}>
                    {spot.num}
                  </span>
                  <p style={{ color: '#ffffff', fontSize: 'clamp(11px, 1.4vw, 14px)', fontWeight: 300, letterSpacing: '0.1em', lineHeight: 1.4, marginBottom: '6px' }}>
                    {spot.title}
                  </p>
                  <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '10px', fontWeight: 300, letterSpacing: '0.05em', lineHeight: 1.5 }}>
                    {spot.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

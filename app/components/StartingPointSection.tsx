'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function StartingPointSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const label1Ref = useRef<HTMLParagraphElement>(null);
  const label2Ref = useRef<HTMLParagraphElement>(null);
  const label3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      if (!section) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=170%',
          pin: true,
          scrub: 1.2,
        },
      });

      tl.fromTo(imageRef.current,
        { scale: 1.06, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1, ease: 'power2.out' }, 0
      );
      tl.fromTo(label1Ref.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }, 0.25
      );
      tl.fromTo(label2Ref.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }, 0.48
      );
      tl.fromTo(label3Ref.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' }, 0.7
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black" ref={sectionRef}>
      <div ref={imageRef} className="absolute inset-0" style={{ opacity: 0 }}>
        <Image src="/images/hanbok/photos/hanbok-studio.jpg" alt="이춘섭 명인 한복" fill sizes="100vw" style={{ objectFit: 'cover', objectPosition: 'center 30%' }} />
        <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.52)' }} />
        <div className="absolute bottom-0 left-0 right-0" style={{ height: '50%', background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.9))' }} />
        <div className="absolute left-0 top-0 bottom-0" style={{ width: '22%', background: 'linear-gradient(to right, rgba(0,0,0,0.5), transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0" style={{ width: '22%', background: 'linear-gradient(to left, rgba(0,0,0,0.5), transparent)' }} />
      </div>

      {/* 상단 진입 페이드 */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none" style={{ height: '28%', background: 'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, transparent 100%)', zIndex: 5 }} />

      {/* 텍스트 — 하단에서 15% 위 (살짝 아래로 조정) */}
      <div
        className="absolute z-10 pointer-events-none px-6"
        style={{ bottom: '15%', left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}
      >
        <div className="text-center">
          <p
            ref={label1Ref}
            style={{ color: '#D6B25E', fontSize: 'clamp(9px, 1.1vw, 12px)', fontWeight: 300, letterSpacing: '0.38em', textTransform: 'uppercase', marginBottom: '1.8rem', opacity: 0 }}
          >
            추천 코스의 시작점
          </p>
          <p
            ref={label2Ref}
            style={{ color: '#D9D9D9', fontSize: 'clamp(16px, 2.8vw, 32px)', fontWeight: 300, letterSpacing: '0.1em', lineHeight: 1.6, marginBottom: '0.4em', opacity: 0 }}
          >
            모든 여정은
          </p>
          <div ref={label3Ref} style={{ opacity: 0 }}>
            <p style={{ color: '#ffffff', fontSize: 'clamp(20px, 3.5vw, 44px)', fontWeight: 200, letterSpacing: '0.12em', lineHeight: 1.4 }}>
              이춘섭 명인 한복에서<br />
              <span style={{ color: '#D6B25E' }}>시작됩니다.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

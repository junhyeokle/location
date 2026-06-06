'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const [imageVisible, setImageVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const scrollIndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 이미지만 0.5초 후 자동 등장
    const t = setTimeout(() => setImageVisible(true), 500);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=160%',
          pin: true,
          pinSpacing: true,
          scrub: 0.8,
        },
      });

      // 스크롤에 따라 텍스트 순차 등장
      tl.fromTo(titleRef.current,
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 0.06
      );
      tl.fromTo(subtitleRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }, 0.42
      );
      tl.fromTo(scrollIndRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.28 }, 0.72
      );
    }, sectionRef);

    return () => { clearTimeout(t); ctx.revert(); };
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full h-screen overflow-hidden bg-black">

      {/* Background image — 0.5초 후 자동 페이드인 */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: imageVisible ? 1 : 0 }}
        transition={{ duration: 2.8, ease: 'easeInOut' }}
      >
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.08 }}
          animate={{ scale: imageVisible ? 1 : 1.08 }}
          transition={{ duration: 3.5, ease: [0.25, 1, 0.5, 1] }}
        >
          <Image
            src="/images/main/hero-hanbok.jpg"
            alt="등화행궁 한복"
            fill
            priority
            unoptimized
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center 35%' }}
          />
        </motion.div>

        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.45) 40%, rgba(0,0,0,0.45) 60%, rgba(0,0,0,0.75) 100%)' }}
        />
        <div
          className="absolute bottom-0 left-0 right-0"
          style={{ height: '35%', background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0.85) 100%)' }}
        />
        {[62, 70, 77, 84, 90].map((top, i) => (
          <div
            key={i}
            className="absolute w-full water-ripple"
            style={{
              top: `${top}%`, height: '1px',
              background: `linear-gradient(to right, transparent 5%, rgba(214,178,94,${0.04 + i * 0.015}) 30%, rgba(255,255,255,${0.02 + i * 0.01}) 50%, rgba(214,178,94,${0.04 + i * 0.015}) 70%, transparent 95%)`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${5.5 + i * 0.4}s`,
            }}
          />
        ))}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 90% 90% at 50% 50%, transparent 45%, rgba(0,0,0,0.45) 100%)' }}
        />
      </motion.div>

      {/* Text — 스크롤 시 순차 등장 */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
        <div className="text-center px-6">
          <h1
            ref={titleRef}
            className="text-gold-gradient"
            style={{
              opacity: 0,
              fontSize: 'clamp(48px, 9.5vw, 112px)',
              fontWeight: 200,
              letterSpacing: '0.18em',
              lineHeight: 1,
              marginBottom: '0.55em',
              textShadow: '0 4px 24px rgba(0,0,0,0.75)',
            }}
          >
            이춘섭 명인 한복
          </h1>
          <p
            ref={subtitleRef}
            style={{
              opacity: 0,
              color: '#ffffff',
              fontSize: 'clamp(13px, 2vw, 21px)',
              fontWeight: 300,
              letterSpacing: '0.3em',
              lineHeight: 1.6,
              textShadow: '0 2px 14px rgba(0,0,0,0.95), 0 0 40px rgba(0,0,0,0.9)',
            }}
          >
            빛이 깃든 한복, 행궁의 결을 걷다
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndRef}
        className="absolute bottom-10 left-1/2 flex flex-col items-center gap-3 z-10"
        style={{ transform: 'translateX(-50%)', opacity: 0 }}
      >
        <span style={{ color: '#D9D9D9', fontSize: '9px', letterSpacing: '0.35em', fontWeight: 300, textTransform: 'uppercase' }}>
          Scroll
        </span>
        <div className="scroll-arrow" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' }}>
          <div style={{ width: '1px', height: '30px', background: 'linear-gradient(to bottom, transparent, rgba(214,178,94,0.75))' }} />
          <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
            <path d="M0 0L4 6L8 0" stroke="rgba(214,178,94,0.75)" strokeWidth="1" />
          </svg>
        </div>
      </div>
    </section>
  );
}

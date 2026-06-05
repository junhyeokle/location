'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FinalCTASection() {
  const router = useRouter();
  const sectionRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      if (!section) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=150%',
          pin: true,
          scrub: 1.2,
        },
      });

      tl.fromTo(labelRef.current,
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }, 0.05
      );
      tl.fromTo(titleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 0.25
      );
      tl.fromTo(buttonsRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 0.55
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/main/cta-night.jpg"
          alt="등화행궁 야경"
          fill
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: 'center 40%' }}
        />
      </div>

      {/* Cinematic overlays */}
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.48)' }} />
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 85% 85% at 50% 50%, transparent 25%, rgba(0,0,0,0.45) 100%)' }}
      />
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none"
        style={{ height: '30%', background: 'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, transparent 100%)' }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{ height: '20%', background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.7))' }}
      />

      {/* Text + CTAs */}
      <div className="relative z-10 text-center px-6">
        <p
          ref={labelRef}
          style={{
            opacity: 0,
            color: '#D9D9D9',
            fontSize: 'clamp(12px, 1.5vw, 15px)',
            fontWeight: 300,
            letterSpacing: '0.32em',
            marginBottom: '1.2rem',
          }}
        >
          당신의 행궁을
        </p>

        <h2
          ref={titleRef}
          className="text-gold-gradient"
          style={{
            opacity: 0,
            fontSize: 'clamp(38px, 7vw, 92px)',
            fontWeight: 200,
            letterSpacing: '0.12em',
            lineHeight: 1.1,
            marginBottom: '4rem',
          }}
        >
          조금 더 특별하게.
        </h2>

        <div
          ref={buttonsRef}
          style={{ opacity: 0, display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}
          className="sm:flex-row sm:gap-4"
        >
          <button
            onClick={() => router.push('/hanbok')}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#D6B25E'; e.currentTarget.style.color = '#000'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#D6B25E'; }}
            style={{
              background: 'rgba(214,178,94,0.06)',
              border: '1px solid rgba(214,178,94,0.35)',
              borderRadius: '2px',
              padding: '15px 50px',
              fontSize: 'clamp(11px, 1.3vw, 13px)',
              fontWeight: 400,
              letterSpacing: '0.25em',
              color: 'rgba(214,178,94,0.65)',
              cursor: 'pointer',
              fontFamily: 'inherit',
              transition: 'all 0.3s ease',
              minWidth: '190px',
            }}
          >
            한복 둘러보기
          </button>

          <button
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.07)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.13)',
              borderRadius: '2px',
              padding: '15px 50px',
              fontSize: 'clamp(11px, 1.3vw, 13px)',
              fontWeight: 300,
              letterSpacing: '0.25em',
              color: 'rgba(255,255,255,0.45)',
              cursor: 'pointer',
              fontFamily: 'inherit',
              transition: 'all 0.3s ease',
              minWidth: '190px',
            }}
          >
            산책 코스 보기
          </button>
        </div>
      </div>
    </section>
  );
}

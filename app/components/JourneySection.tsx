'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function JourneySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);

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

      tl.to(overlayRef.current, { opacity: 0.28, duration: 0.8 }, 0);
      tl.fromTo(dividerRef.current,
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, duration: 0.45, ease: 'power2.out' }, 0.1
      );
      tl.fromTo(line1Ref.current,
        { opacity: 0, y: 38 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 0.2
      );
      tl.fromTo(line2Ref.current,
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 0.5
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-black"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/main/journey-haenggung.jpg"
          alt="화성행궁 야경"
          fill sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: 'center 40%' }}
        />
      </div>

      <div
        ref={overlayRef}
        className="absolute inset-0"
        style={{ background: 'rgba(0,0,0,0.68)', opacity: 0.68 }}
      />
      <div className="absolute top-0 left-0 right-0 pointer-events-none" style={{ height: '30%', background: 'linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, transparent 100%)', zIndex: 5 }} />
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none" style={{ height: '35%', background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.85))', zIndex: 5 }} />
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 88% 88% at 50% 50%, transparent 38%, rgba(0,0,0,0.42) 100%)' }} />

      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 px-6">
        <div className="text-center max-w-3xl">
          <div ref={dividerRef} style={{ width: '40px', height: '1px', background: 'rgba(214,178,94,0.6)', margin: '0 auto 3rem', opacity: 0 }} />
          <div ref={line1Ref} style={{ opacity: 0 }}>
            <p style={{ color: '#ffffff', fontSize: 'clamp(30px, 5.5vw, 66px)', fontWeight: 200, letterSpacing: '0.12em', lineHeight: 1.2, marginBottom: '1.2em' }}>
              한복을 입는 순간
            </p>
          </div>
          <div ref={line2Ref} style={{ opacity: 0 }}>
            <p style={{ color: '#D9D9D9', fontSize: 'clamp(16px, 2.5vw, 30px)', fontWeight: 300, letterSpacing: '0.08em', lineHeight: 1.8 }}>
              단순한 대여가 아닌<br />하나의 여정이 시작됩니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

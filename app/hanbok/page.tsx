'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { useRouter } from 'next/navigation';
import NavBar from '../components/NavBar';

const N   = 7;
const CW  = 240;
const CH  = 580;
const R   = 1800;
const OVF = 140;

const ITEMS = [
  { id: 'traditional', title: '전통 한복', price: '45,000원~', bg: '/images/hanbok/backgrounds/bg-01.jpg', photo: '/images/hanbok/photos/hanbok-traditional.jpg' },
  { id: 'fusion',      title: '퓨전 한복', price: '38,000원~', bg: '/images/hanbok/backgrounds/bg-02.jpg', photo: '/images/hanbok/photos/hanbok-fusion.jpg' },
  { id: 'couple',      title: '커플 한복', price: '70,000원~', bg: '/images/hanbok/backgrounds/bg-03.jpg', photo: '/images/hanbok/photos/hanbok-couple.jpg' },
  { id: 'kids',        title: '아동 한복', price: '28,000원~', bg: '/images/hanbok/backgrounds/bg-04.jpg', photo: '/images/hanbok/photos/photo-04.jpg' },
  { id: 'formal',      title: '예복 한복', price: '55,000원~', bg: '/images/hanbok/backgrounds/bg-05.jpg', photo: '/images/hanbok/photos/photo-05.jpg' },
  { id: 'daily',       title: '생활 한복', price: '32,000원~', bg: '/images/hanbok/backgrounds/bg-06.jpg', photo: '/images/hanbok/photos/photo-06.jpg' },
  { id: 'wedding',     title: '혼례 한복', price: '90,000원~', bg: '/images/hanbok/backgrounds/bg-07.jpg', photo: '/images/hanbok/photos/photo-07.jpg' },
];

function getSlot(idx: number, center: number): number {
  let r = ((idx - center) % N + N) % N;
  if (r > Math.floor(N / 2)) r -= N;
  return r;
}

export default function HanbokPage() {
  const [center, setCenter] = useState(0);
  const router    = useRouter();
  const isAnim    = useRef(false);
  const stepRef   = useRef(0.17);

  const cardEls   = useRef<(HTMLDivElement | null)[]>(Array(N).fill(null));
  const labelRef  = useRef<HTMLParagraphElement>(null);
  const h1Ref     = useRef<HTMLHeadingElement>(null);
  const subRef    = useRef<HTMLParagraphElement>(null);

  // Two background div refs for ping-pong cross-fade (7 → 2 GPU textures)
  const bgA       = useRef<HTMLDivElement>(null);
  const bgB       = useRef<HTMLDivElement>(null);
  const bgActive  = useRef<'a' | 'b'>('a');

  function arcPos(slot: number) {
    const a = slot * stepRef.current;
    return {
      x:      R * Math.sin(a),
      y:      R * (1 - Math.cos(a)),
      rotate: (a * 180) / Math.PI,
    };
  }

  function switchBg(newBg: string) {
    const incoming = bgActive.current === 'a' ? bgB.current : bgA.current;
    const outgoing = bgActive.current === 'a' ? bgA.current : bgB.current;
    if (incoming) incoming.style.backgroundImage = `url(${newBg})`;
    gsap.to(outgoing, { opacity: 0, duration: 0.38, ease: 'power2.inOut' });
    gsap.to(incoming, { opacity: 1, duration: 0.38, ease: 'power2.inOut' });
    bgActive.current = bgActive.current === 'a' ? 'b' : 'a';
  }

  // ── mount ────────────────────────────────────────────
  useEffect(() => {
    const vw = window.innerWidth;
    stepRef.current = Math.asin(Math.min((vw / 2 - CW / 2) / R, 0.95)) / 2;

    // Seed slot A with first background, then fade in
    if (bgA.current) bgA.current.style.backgroundImage = `url(${ITEMS[0].bg})`;
    gsap.set([bgA.current, bgB.current], { opacity: 0 });
    gsap.to(bgA.current, { opacity: 1, duration: 0.35, delay: 0.15, ease: 'power2.out' });

    gsap.set(labelRef.current, { opacity: 0 });
    gsap.set(h1Ref.current,    { opacity: 0, y: -18 });
    gsap.set(subRef.current,   { opacity: 0 });

    cardEls.current.forEach((el, i) => {
      if (!el) return;
      const slot = getSlot(i, 0);
      const pos  = arcPos(slot);
      gsap.set(el, {
        x:       pos.x,
        y:       pos.y + 160,
        rotate:  pos.rotate,
        opacity: 0,
        zIndex:  Math.max(1, 4 - Math.abs(slot)),
        force3D: true,
      });
    });

    const entries = ([-2, -1, 0, 1, 2] as const).map(s => ({
      el:  cardEls.current[((s % N) + N) % N],
      pos: arcPos(s),
    }));

    const tl = gsap.timeline({ delay: 0.15 });
    tl.to(labelRef.current, { opacity: 1, duration: 0.4,  ease: 'power2.out'  }, 0);
    tl.to(h1Ref.current,    { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }, 0.08);
    tl.to(subRef.current,   { opacity: 1, duration: 0.4,  ease: 'power2.out'  }, 0.28);

    entries.forEach(({ el, pos }, i) => {
      if (!el) return;
      tl.fromTo(el,
        { x: pos.x, y: pos.y + 160, rotate: pos.rotate, opacity: 0 },
        { x: pos.x, y: pos.y,       rotate: pos.rotate, opacity: 1, duration: 0.44, ease: 'power3.out', force3D: true },
        0.1 + i * 0.065
      );
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── card click ───────────────────────────────────────
  function handleCardClick(clickedIdx: number) {
    if (clickedIdx === center || isAnim.current) return;
    isAnim.current = true;

    const oldCenter = center;
    const newCenter = clickedIdx;

    switchBg(ITEMS[newCenter].bg);

    cardEls.current.forEach((el, i) => {
      if (!el) return;
      const oldSlot   = getSlot(i, oldCenter);
      const newSlot   = getSlot(i, newCenter);
      const oldHidden = Math.abs(oldSlot) === 3;
      const newHidden = Math.abs(newSlot) === 3;

      if (oldHidden && newHidden) {
        const p = arcPos(newSlot);
        gsap.set(el, { x: p.x, y: p.y, rotate: p.rotate, opacity: 0, zIndex: 1 });
        return;
      }

      const sideFlip = Math.sign(oldSlot) !== Math.sign(newSlot);
      if (oldHidden && !newHidden && sideFlip) {
        const tp = arcPos(newSlot < 0 ? -3 : 3);
        gsap.set(el, { x: tp.x, y: tp.y, rotate: tp.rotate, opacity: 0 });
      }

      const p = arcPos(newSlot);
      gsap.to(el, {
        x:        p.x,
        y:        p.y,
        rotate:   p.rotate,
        opacity:  Math.abs(newSlot) <= 2 ? 1 : 0,
        zIndex:   Math.max(1, 4 - Math.abs(newSlot)),
        duration: 0.65,
        ease:     'power3.out',
        force3D:  true,
      });
    });

    setCenter(newCenter);
    setTimeout(() => { isAnim.current = false; }, 700);
  }

  const bgStyle: React.CSSProperties = {
    position:          'absolute',
    inset:             0,
    zIndex:            0,
    backgroundSize:    'cover',
    backgroundPosition:'center',
    willChange:        'opacity',
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100vh', overflow: 'hidden', background: '#000' }}>

      {/* ── Two background layers (ping-pong, 2 GPU textures instead of 7) ── */}
      <div ref={bgA} style={bgStyle} />
      <div ref={bgB} style={bgStyle} />

      {/* Dark overlay */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, background: 'rgba(0,0,0,0.55)' }} />

      {/* NavBar */}
      <div style={{ position: 'relative', zIndex: 30 }}>
        <NavBar />
      </div>

      {/* ── Title + button ── */}
      <div style={{ position: 'relative', zIndex: 20, textAlign: 'center', paddingTop: '110px' }}>
        <p
          ref={labelRef}
          style={{ color: '#D6B25E', fontSize: '10px', letterSpacing: '0.4em', fontWeight: 300, marginBottom: '18px' }}
        >
          COLLECTION
        </p>
        <h1
          ref={h1Ref}
          style={{ color: '#fff', fontSize: 'clamp(28px, 4vw, 54px)', fontWeight: 200, letterSpacing: '0.12em', lineHeight: 1.2, marginBottom: '16px' }}
        >
          이춘섭 명인의<br />한복 컬렉션
        </h1>
        <p
          ref={subRef}
          style={{ color: 'rgba(255,255,255,0.38)', fontSize: 'clamp(12px, 1.4vw, 14px)', fontWeight: 300, letterSpacing: '0.08em', marginBottom: '32px' }}
        >
          행궁동에서 만나는 특별한 한복 경험
        </p>
        <button
          onClick={() => router.push(`/hanbok/${ITEMS[center].id}`)}
          style={{
            background:    'rgba(255,255,255,0.10)',
            border:        '1px solid rgba(255,255,255,0.2)',
            borderRadius:  '100px',
            padding:       '10px 28px',
            color:         '#fff',
            fontSize:      '11px',
            fontWeight:    300,
            letterSpacing: '0.22em',
            cursor:        'pointer',
            fontFamily:    'inherit',
            transition:    'background 0.25s ease, border-color 0.25s ease',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background  = 'rgba(255,255,255,0.18)';
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background  = 'rgba(255,255,255,0.10)';
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
          }}
        >
          자세히 살펴보기
        </button>
      </div>

      {/* ── Cards container ── */}
      <div style={{ position: 'absolute', bottom: -OVF, left: '50%', zIndex: 10 }}>
        {ITEMS.map((item, i) => (
          <div
            key={i}
            ref={el => { cardEls.current[i] = el; }}
            style={{
              position:   'absolute',
              width:      CW,
              height:     CH,
              top:        -CH,
              left:       -(CW / 2),
              cursor:     i === center ? 'default' : 'pointer',
              userSelect: 'none',
              willChange: 'transform, opacity',
            }}
            onClick={() => handleCardClick(i)}
          >
            <div
              style={{
                position:     'relative',
                width:        '100%',
                height:       '100%',
                borderRadius: `${CW / 2}px ${CW / 2}px 18px 18px`,
                background:   '#151515',
                border:       '1px solid rgba(255,255,255,0.08)',
                overflow:     'hidden',
              }}
            >
              <Image
                src={item.photo}
                alt={item.title}
                fill
                sizes={`${CW}px`}
                style={{ objectFit: 'cover', objectPosition: 'top center' }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

'use client';

import { useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';

// Steps 1-7: detail pan sections (DETAILS[0]=전경, [1]=깃, ..., [6]=전통문양)
// annotX/Y: 점 위치 (왼쪽 패널 %)   annotBendX/Y: 꺾이는 지점 (%)
// 선은 점 → 꺾임점 → 오른쪽 끝(97%) 순서로 draw-in
// null이면 어노테이션 없음
const DETAILS = [
  { title: '전통 한복 전경', sub: 'Full Silhouette',       panY:  0,   scale: 1.0,
    annotX: null, annotY: null, annotBendX: null, annotBendY: null,
    desc: '수백 년의 미(美)를 담아\n이춘섭 명인이 손수 재단한 이 전통 한복은\n조선 후기 궁중 복식의 기품을 현대에 되살린 작품입니다.\n\n고급 명주 원단과 수작업 자수 기법이 만나\n시간을 초월한 아름다움을 선사합니다.' },
  { title: '깃',             sub: 'Git — Collar',          panY: 10,    scale: 1.5,
    annotX: 55,   annotY: 20,   annotBendX: 85,   annotBendY: 39,
    desc: '한복의 얼굴이라 불리는 깃(領)은\n단 몇 센티미터의 곡선 안에\n수백 년 한복 미학의 정수를 담고 있습니다.\n\n직선과 곡선이 만나는 깃의 형태는\n착용자의 목선을 따라 우아하게 열립니다.' },
  { title: '저고리',          sub: 'Jeogori — Upper Garment', panY: 10, scale: 1.5,
    annotX: 60,   annotY: 25,   annotBendX: 78,   annotBendY: 42,
    desc: '짧고 단아한 저고리는 한복 상의의 정수입니다.\n\n명주 원단 특유의 부드러운 광택이 빛을 머금으며\n착용자의 기품을 한층 높여줍니다.' },
  { title: '고름',            sub: 'Goreum — Ribbon',       panY:  10,   scale: 1.5,
    annotX: 45,   annotY: 30,   annotBendX: 78,   annotBendY: 40.5,
    desc: '여밈과 장식, 두 역할을 함께 수행하는 고름은\n한복의 선(線)을 완성하는 요소입니다.\n\n걸음걸이에 따라 흔들리는 고름 끝은\n생동감 넘치는 리듬감을 더합니다.' },
  { title: '소매 자수',       sub: 'Sleeve Embroidery',     panY:  2,   scale: 2.0,
    annotX: 65,   annotY: 45,   annotBendX: 78,   annotBendY: 40,
    desc: '소매 끝을 따라 놓인 손 자수는\n이 작품의 가장 섬세한 아름다움입니다.\n\n궁중 모란 문양을 본딴 수놓음은\n실 한 올 한 올에 장인의 정성이 담겼습니다.' },
  { title: '치마',            sub: 'Chima — Skirt',         panY:  3,  scale: 1.3,
    annotX: 60,   annotY: 62,   annotBendX: 78,   annotBendY: 40,
    desc: '풍성하게 펼쳐지는 치마의 실루엣은\n착용자의 발걸음을 따라 살아 숨쉽니다.\n\n전통 방식으로 박음질된 주름은\n움직임에 따라 다른 표정을 보여줍니다.' },
  { title: '전통 문양',       sub: 'Traditional Pattern',   panY:  0,   scale: 1.0,
    annotX: null, annotY: null, annotBendX: null, annotBendY: null,
    desc: '비단 위에 수놓인 꽃과 나비 문양은\n단순한 장식이 아닌\n복(福)과 장수(長壽)를 기원하는\n조상의 염원을 담고 있습니다.' },
];

const ORIGINAL_CUTOUT = '/images/hanbok/cutouts/hanbok-traditional-nobackground.jpg';

// Steps 8-10: view swaps
const VIEW_STEPS = [
  { title: '다양한 시선',  sub: 'Multiple Perspectives', imgSrc: null,
    desc: '한복이 지닌 아름다움은\n어느 각도에서 바라보아도\n변함없이 빛납니다.' },
  { title: '옆모습',       sub: 'Side View',             imgSrc: '/images/hanbok/cutouts/hanbok-traditional-side.jpg',
    desc: '측면에서 바라본 저고리와 치마의\n실루엣이 만들어내는\n우아한 곡선의 흐름.' },
  { title: '뒷모습',       sub: 'Back View',             imgSrc: '/images/hanbok/cutouts/hanbok-traditional-back.jpg',
    desc: '뒤에서 드리워지는 치마의\n풍성한 주름과 고름 끝이 만드는\n또 다른 아름다움.' },
];

const SPOTS = [
  { num: '01', name: '꽃이 피는 한복정원', bg: '/images/hanbok/spots/spot-01.jpg', desc: '봄꽃이 만개한 행궁 정원에서\n한복의 색감이 더욱 빛납니다.' },
  { num: '02', name: '등화 산책길',         bg: '/images/hanbok/spots/spot-02.jpg', desc: '등불이 켜지는 저녁, 빛과 한복이\n만들어내는 특별한 순간.' },
  { num: '03', name: '공방거리',             bg: '/images/hanbok/spots/spot-03.jpg', desc: '전통 공예와 문화가 살아있는\n행궁동의 중심 거리.' },
];

// step 0=intro, 1=전경, 2=깃, 3=저고리, 4=고름, 5=소매자수, 6=치마, 7=전통문양
// step 8=다양한시선, 9=옆모습, 10=뒷모습, 11=recs
const TOTAL_STEPS = 12;

interface Props { onClose: () => void; }

export default function HanbokDetailExhibition({ onClose }: Props) {
  const containerRef   = useRef<HTMLDivElement>(null);
  const bgImgRef       = useRef<HTMLDivElement>(null);
  const imgWrapRef     = useRef<HTMLDivElement>(null);
  const introRightRef  = useRef<HTMLDivElement>(null);
  const detailPanelRef = useRef<HTMLDivElement>(null);
  const titleRef       = useRef<HTMLParagraphElement>(null);
  const panelSubRef    = useRef<HTMLParagraphElement>(null);
  const panelDescRef   = useRef<HTMLParagraphElement>(null);
  const recsRef        = useRef<HTMLDivElement>(null);
  const recsScrollRef  = useRef<HTMLDivElement>(null);

  // SVG annotation refs — 단일 <path>로 dead time 제로 (꺾임점 멈춤 없음)
  const annotDotRef     = useRef<SVGCircleElement>(null);
  const annotRingRef    = useRef<SVGCircleElement>(null);
  const annotPathRef    = useRef<SVGPathElement>(null);
  const annotSvgRef     = useRef<SVGSVGElement>(null);
  // 현재 표시 중인 어노테이션 파라미터 (resize 시 즉시 재계산용)
  const currentAnnotRef = useRef<{ x: number; y: number; bx: number; by: number } | null>(null);

  const stepRef   = useRef(0);
  const isAnimRef = useRef(false);
  const accumRef  = useRef(0);

  // 컷아웃 이미지 ping-pong 레이어 (동시 교차페이드 → 깜빡임 없음)
  const imgLayerARef   = useRef<HTMLDivElement>(null);
  const imgLayerBRef   = useRef<HTMLDivElement>(null);
  const imgElARef      = useRef<HTMLImageElement>(null);
  const imgElBRef      = useRef<HTMLImageElement>(null);
  const activeLayerRef = useRef<'a' | 'b'>('a');   // 현재 보이는 레이어
  const cutoutSrcRef   = useRef(ORIGINAL_CUTOUT);   // 중복 전환 방지용

  // Use ref-based fn to avoid stale closures from wheel listener
  const advanceFn = useRef<(dir: 1 | -1) => void>((_: 1 | -1) => {});

  function showText(title: string, sub: string, desc: string) {
    const els = [titleRef.current, panelSubRef.current, panelDescRef.current];
    gsap.to(els, {
      opacity: 0, y: 8, duration: 0.2, ease: 'power2.in',
      onComplete() {
        if (titleRef.current)    titleRef.current.textContent    = title;
        if (panelSubRef.current) panelSubRef.current.textContent = sub;
        if (panelDescRef.current)panelDescRef.current.textContent= desc;
        gsap.to(els, { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: 'power3.out' });
      },
    });
  }

  function panImage(yPercent: number, scale: number) {
    gsap.to(imgWrapRef.current, { yPercent, scale, duration: 1.2, ease: 'power2.inOut' });
  }

  function showAnnotation(x: number, y: number, bx: number, by: number) {
    const dot  = annotDotRef.current;
    const ring = annotRingRef.current;
    const path = annotPathRef.current;
    const svg  = annotSvgRef.current;
    if (!dot || !ring || !path || !svg) return;

    // 현재 파라미터 저장 (resize 시 즉시 재계산용)
    currentAnnotRef.current = { x, y, bx, by };

    // 실행 중인 트윈 먼저 끊기
    gsap.killTweensOf([dot, ring, path]);

    // SVG 실제 픽셀 크기로 좌표 계산 → getTotalLength()와 정확히 일치
    const { width: W, height: H } = svg.getBoundingClientRect();
    // annotX/Y는 왼쪽 패널(60%) 기준 % → SVG 전체(100%) 기준이므로 ×0.6
    const px  = (x  * 0.6 / 100) * W;
    const py  = (y        / 100) * H;
    const bpx = (bx * 0.6 / 100) * W;
    // 선의 수평 y: 실제 타이틀 텍스트 중심 y (창 크기와 무관하게 항상 글 옆에 위치)
    const svgRect  = svg.getBoundingClientRect();
    const titleEl  = titleRef.current;
    const lineY    = titleEl
      ? titleEl.getBoundingClientRect().top - svgRect.top + titleEl.offsetHeight / 2
      : (by / 100) * H;
    // 오른쪽 패널 텍스트 시작점: 60% + 패딩(clamp(28px, 4.5vw, 68px)) 직전
    const epx = 0.6 * W + Math.max(28, Math.min(68, W * 0.045)) - 6;

    const dotPctX = `${x * 0.6}%`;
    const dotPctY = `${y}%`;
    dot.setAttribute('cx',  dotPctX);  dot.setAttribute('cy',  dotPctY);
    ring.setAttribute('cx', dotPctX);  ring.setAttribute('cy', dotPctY);

    // 두 선분 대신 단일 꺾인 경로 → 꺾임점에서 멈춤 원천 차단
    path.setAttribute('d', `M ${px} ${py} L ${bpx} ${lineY} L ${epx} ${lineY}`);

    // 실제 경로 길이만큼만 dasharray → dead time 완전 제거
    const len = path.getTotalLength();
    gsap.set(path,        { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
    gsap.set([dot, ring], { opacity: 0, scale: 0, transformOrigin: `${dotPctX} ${dotPctY}` });

    // 글 전환(0.2s fade-out)과 동시에 선 등장 — delay 없이 바로 시작
    const tl = gsap.timeline({ delay: 0.15 });
    tl.to([dot, ring], {
      opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(1.4)',
      transformOrigin: `${dotPctX} ${dotPctY}`,
    }, 0);
    // 단일 경로 draw-in — 꺾임점을 멈춤 없이 매끄럽게 통과, 글 나타나는 속도와 맞춤
    tl.to(path, { strokeDashoffset: 0, duration: 0.85, ease: 'power1.inOut' }, 0);
  }

  function hideAnnotation() {
    currentAnnotRef.current = null;
    gsap.to([annotDotRef.current, annotRingRef.current, annotPathRef.current], {
      opacity: 0, duration: 0.2, ease: 'power2.in',
    });
  }

  // Update advanceFn after every render so it always has fresh showText/panImage
  useEffect(() => {
    advanceFn.current = (dir: 1 | -1) => {
      const next = Math.max(0, Math.min(TOTAL_STEPS - 1, stepRef.current + dir));
      if (next === stepRef.current || isAnimRef.current) return;
      isAnimRef.current = true;
      const prev = stepRef.current;
      stepRef.current  = next;

      // 0 → 1: intro text out, detail panel in
      if (next === 1 && dir === 1) {
        gsap.to(introRightRef.current,  { opacity: 0, x: 20, duration: 0.5, ease: 'power2.in' });
        gsap.to(detailPanelRef.current, { opacity: 1, x: 0,  duration: 0.6, delay: 0.3, ease: 'power3.out' });
        showText(DETAILS[0].title, DETAILS[0].sub, DETAILS[0].desc);
        panImage(DETAILS[0].panY, DETAILS[0].scale);
      }

      // any → 0: restore intro
      if (next === 0) {
        gsap.to(detailPanelRef.current, { opacity: 0, x: 20, duration: 0.4, ease: 'power2.in' });
        gsap.to(introRightRef.current,  { opacity: 1, x: 0,  duration: 0.55, delay: 0.25, ease: 'power3.out' });
        panImage(0, 1.0);
      }

      // step 2 이상에서는 intro 텍스트가 반드시 숨겨지도록 강제 처리
      if (next >= 2) {
        gsap.killTweensOf(introRightRef.current);
        gsap.set(introRightRef.current, { opacity: 0, x: 20 });
      }

      // 2-7: detail pan sections (DETAILS[1..6] = 깃..전통문양)
      if (next >= 2 && next <= 7) {
        const d = DETAILS[next - 1];
        showText(d.title, d.sub, d.desc);
        panImage(d.panY, d.scale);
        hideAnnotation();
        if (d.annotX !== null && d.annotY !== null && d.annotBendX !== null && d.annotBendY !== null)
          showAnnotation(d.annotX, d.annotY, d.annotBendX, d.annotBendY);
      }

      // going back to step 1 from detail range
      if (next === 1 && prev >= 2) {
        showText(DETAILS[0].title, DETAILS[0].sub, DETAILS[0].desc);
        panImage(DETAILS[0].panY, DETAILS[0].scale);
        hideAnnotation();
      }

      // ping-pong 크로스페이드 — 두 레이어를 동시에 교차해 깜빡임 완전 제거
      const swapCutout = (newSrc: string) => {
        if (newSrc === cutoutSrcRef.current) return;
        cutoutSrcRef.current = newSrc;

        const isA    = activeLayerRef.current === 'a';
        const outDiv = isA ? imgLayerARef.current : imgLayerBRef.current;
        const inDiv  = isA ? imgLayerBRef.current : imgLayerARef.current;
        const inEl   = isA ? imgElBRef.current    : imgElARef.current;
        if (!outDiv || !inDiv || !inEl) return;

        // 레이어 전환 표시 먼저 (stale closure 방지)
        activeLayerRef.current = isA ? 'b' : 'a';

        const doFade = () => {
          gsap.killTweensOf([outDiv, inDiv]);
          gsap.to(outDiv, { opacity: 0, duration: 0.55, ease: 'power2.inOut' });
          gsap.to(inDiv,  { opacity: 1, duration: 0.55, ease: 'power2.inOut' });
        };

        // 이미 캐시된 이미지면 즉시 교차, 아니면 로드 후 교차
        inEl.onload = null;
        inEl.src = newSrc;
        if (inEl.complete && inEl.naturalWidth > 0) {
          doFade();
        } else {
          inEl.onload = () => { inEl.onload = null; doFade(); };
        }
      };

      // 8-10: view swap steps (옆/뒷모습 컷아웃 스왑)
      if (next >= 8 && next <= 10) {
        const v = VIEW_STEPS[next - 8];
        showText(v.title, v.sub, v.desc);
        panImage(0, 1.0);
        hideAnnotation();
        swapCutout(v.imgSrc ?? ORIGINAL_CUTOUT);
      }

      // back from view steps to 전통문양
      if (next === 7 && prev >= 8) {
        showText(DETAILS[6].title, DETAILS[6].sub, DETAILS[6].desc);
        panImage(DETAILS[6].panY, DETAILS[6].scale);
        hideAnnotation();
        swapCutout(ORIGINAL_CUTOUT);
      }

      // 11: slide recs panel up
      if (next === 11) {
        gsap.to(recsRef.current, { y: '0%', duration: 0.9, ease: 'power3.inOut' });
      }
      if (next === 10 && prev === 11) {
        gsap.to(recsRef.current, { y: '100%', duration: 0.7, ease: 'power3.inOut' });
      }

      // 스크롤 빠를 때 섹션 스킵 방지
      setTimeout(() => { isAnimRef.current = false; }, 900);
    };
  });

  // ── mount ────────────────────────────────────────────
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    document.body.style.overflow = 'hidden';

    gsap.fromTo(container, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power2.out' });
    gsap.to(bgImgRef.current,  { opacity: 0, duration: 1.1, delay: 1.0, ease: 'power2.inOut' });
    gsap.to(imgWrapRef.current,{ opacity: 1, duration: 1.1, delay: 1.0, ease: 'power2.inOut' });
    gsap.fromTo(introRightRef.current,
      { opacity: 0, x: 36 },
      { opacity: 1, x: 0, duration: 0.9, delay: 0.55, ease: 'power3.out' }
    );
    gsap.set(detailPanelRef.current, { opacity: 0, x: 30 });
    gsap.set(recsRef.current,        { y: '100%' });

    if (titleRef.current)    titleRef.current.textContent    = DETAILS[0].title;
    if (panelSubRef.current) panelSubRef.current.textContent = DETAILS[0].sub;
    if (panelDescRef.current)panelDescRef.current.textContent= DETAILS[0].desc;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();

      // In recs mode: forward scroll to recs panel; scroll-up at top exits
      if (stepRef.current === 11 && recsScrollRef.current) {
        if (e.deltaY < 0 && recsScrollRef.current.scrollTop <= 0) {
          advanceFn.current(-1);
        } else {
          recsScrollRef.current.scrollTop += e.deltaY;
        }
        return;
      }

      accumRef.current += e.deltaY;
      if (accumRef.current >  80) { accumRef.current = 0; advanceFn.current(1);  }
      if (accumRef.current < -80) { accumRef.current = 0; advanceFn.current(-1); }
    };

    // 창 크기 변경 시 어노테이션 선 좌표 즉시 재계산 (픽셀 기반이므로 필수)
    const onAnnotResize = () => {
      const curr  = currentAnnotRef.current;
      const path  = annotPathRef.current;
      const svg   = annotSvgRef.current;
      const title = titleRef.current;
      if (!curr || !path || !svg) return;
      const svgRect = svg.getBoundingClientRect();
      const W = svgRect.width;
      const H = svgRect.height;
      const px  = (curr.x  * 0.6 / 100) * W;
      const py  = (curr.y        / 100) * H;
      const bpx = (curr.bx * 0.6 / 100) * W;
      // 실제 타이틀 텍스트 y 위치 사용
      const lineY = title
        ? title.getBoundingClientRect().top - svgRect.top + title.offsetHeight / 2
        : (curr.by / 100) * H;
      const epx = 0.6 * W + Math.max(28, Math.min(68, W * 0.045)) - 6;
      path.setAttribute('d', `M ${px} ${py} L ${bpx} ${lineY} L ${epx} ${lineY}`);
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: 0, opacity: 1 });
    };

    container.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('resize', onAnnotResize);
    return () => {
      container.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onAnnotResize);
      document.body.style.overflow = '';
    };
  }, []);

  const handleClose = useCallback(() => {
    document.body.style.overflow = '';
    gsap.to(containerRef.current, {
      opacity: 0, duration: 0.45, ease: 'power2.in', onComplete: onClose,
    });
  }, [onClose]);

  const pp = 'clamp(28px, 4.5vw, 68px)';

  return (
    <div
      ref={containerRef}
      style={{ position: 'fixed', inset: 0, zIndex: 200, background: '#000', overflow: 'hidden' }}
    >
      {/* Close button */}
      <button
        onClick={handleClose}
        style={{
          position: 'fixed', top: '26px', right: '28px', zIndex: 300,
          background: 'transparent', border: '1px solid rgba(255,255,255,0.22)',
          borderRadius: '100px', padding: '7px 18px',
          color: 'rgba(255,255,255,0.6)', fontSize: '10px', letterSpacing: '0.2em',
          cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s ease',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = '#fff'; }}
        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; }}
      >
        ← 컬렉션
      </button>

      {/* ── Main split panel ── */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex' }}>

        {/* Left 60%: hanbok image */}
        <div style={{ flex: '0 0 60%', position: 'relative', overflow: 'hidden', background: '#0a0a0a' }}>

          {/* Background photo — fades out after 1s */}
          <div ref={bgImgRef} style={{ position: 'absolute', inset: 0 }}>
            <Image
              src="/images/hanbok/photos/hanbok-traditional.jpg"
              alt="전통 한복"
              fill priority
              sizes="60vw"
              quality={88}
              style={{ objectFit: 'cover', objectPosition: 'top center' }}
            />
          </div>

          {/* Cutout — ping-pong 두 레이어 교차페이드, GSAP yPercent/scale pan/zoom */}
          <div
            ref={imgWrapRef}
            style={{ position: 'absolute', inset: 0, opacity: 0, willChange: 'transform, opacity' }}
          >
            {/* 레이어 A (초기 active) */}
            <div ref={imgLayerARef} style={{ position: 'absolute', inset: 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={imgElARef}
                src={ORIGINAL_CUTOUT}
                alt="전통 한복"
                style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center top' }}
              />
            </div>
            {/* 레이어 B (비활성, 교차 시 fade-in) */}
            <div ref={imgLayerBRef} style={{ position: 'absolute', inset: 0, opacity: 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={imgElBRef}
                src={ORIGINAL_CUTOUT}
                alt="전통 한복"
                style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center top' }}
              />
            </div>
          </div>

          {/* Bottom vignette */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to bottom, transparent 55%, rgba(0,0,0,0.7) 100%)',
            pointerEvents: 'none',
          }} />

        </div>

        {/* Right 40%: text panels (stacked absolutely, toggled via opacity) */}
        <div style={{ flex: '0 0 40%', position: 'relative' }}>

          {/* Intro */}
          <div
            ref={introRightRef}
            style={{
              position: 'absolute', inset: 0,
              display: 'flex', flexDirection: 'column', justifyContent: 'center',
              padding: `0 ${pp}`, opacity: 0,
            }}
          >
            <p style={{ color: '#D6B25E', fontSize: '9px', letterSpacing: '0.38em', fontWeight: 300, marginBottom: '22px' }}>
              COLLECTION No.01
            </p>
            <h1 style={{ color: '#fff', fontSize: 'clamp(34px, 4.5vw, 56px)', fontWeight: 200, letterSpacing: '0.1em', lineHeight: 1.2, marginBottom: '22px' }}>
              전통<br />한복
            </h1>
            <div style={{ width: '28px', height: '1px', background: 'rgba(214,178,94,0.5)', marginBottom: '26px' }} />
            <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 'clamp(12px, 1.3vw, 14px)', fontWeight: 300, lineHeight: 1.95, letterSpacing: '0.04em' }}>
              조선 후기 궁중 복식의 기품을 현대에 되살린<br />
              이춘섭 명인의 대표 컬렉션입니다.
            </p>
            <p style={{ color: 'rgba(255,255,255,0.22)', fontSize: '10px', fontWeight: 300, letterSpacing: '0.1em', marginTop: '52px', lineHeight: 1.6 }}>
              아래로 스크롤하여<br />한복의 세부를 살펴보세요
            </p>
          </div>

          {/* Detail text panel */}
          <div
            ref={detailPanelRef}
            style={{
              position: 'absolute', inset: 0,
              display: 'flex', flexDirection: 'column', justifyContent: 'center',
              padding: `0 ${pp}`, opacity: 0,
            }}
          >
            <p style={{ color: 'rgba(255,255,255,0.18)', fontSize: '9px', letterSpacing: '0.3em', fontWeight: 300, marginBottom: '36px' }}>
              DETAIL STUDY
            </p>
            <p
              ref={titleRef}
              style={{ color: '#D6B25E', fontSize: 'clamp(22px, 3vw, 36px)', fontWeight: 200, letterSpacing: '0.12em', marginBottom: '10px', lineHeight: 1.2 }}
            />
            <p
              ref={panelSubRef}
              style={{ color: 'rgba(255,255,255,0.28)', fontSize: '9px', letterSpacing: '0.28em', fontWeight: 300, marginBottom: '30px', textTransform: 'uppercase' }}
            />
            <div style={{ width: '22px', height: '1px', background: 'rgba(255,255,255,0.12)', marginBottom: '26px' }} />
            <p
              ref={panelDescRef}
              style={{ color: 'rgba(255,255,255,0.7)', fontSize: 'clamp(12px, 1.25vw, 14px)', fontWeight: 300, lineHeight: 2.0, letterSpacing: '0.04em', whiteSpace: 'pre-line' }}
            />
          </div>
        </div>

        {/* SVG annotation — absolute over full split panel so line crosses left→right */}
        <svg ref={annotSvgRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
          {/* 단일 꺾인 경로: dot → bend → right (멈춤 없는 연속 draw-in) */}
          <path ref={annotPathRef}
            stroke="rgba(214,178,94,0.65)" strokeWidth="1.5"
            fill="none" opacity="0"
          />
          {/* Outer ring */}
          <circle ref={annotRingRef}
            cx="33%" cy="20%" r="10"
            fill="none" stroke="rgba(214,178,94,0.22)" strokeWidth="1" opacity="0"
          />
          {/* Inner dot */}
          <circle ref={annotDotRef}
            cx="33%" cy="20%" r="3.5"
            fill="#D6B25E" opacity="0"
          />
        </svg>
      </div>

      {/* Scroll cue */}
      <div style={{
        position: 'fixed', bottom: '28px', left: '30%', zIndex: 250,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px',
        pointerEvents: 'none',
      }}>
        <div style={{ fontSize: '8px', color: 'rgba(255,255,255,0.18)', letterSpacing: '0.22em' }}>SCROLL</div>
        <div style={{ width: '1px', height: '24px', background: 'linear-gradient(to bottom, rgba(255,255,255,0.18), transparent)' }} />
      </div>

      {/* ── Recommendations panel (slides up from below) ── */}
      <div
        ref={recsRef}
        style={{ position: 'absolute', inset: 0, zIndex: 10, background: '#040404', overflow: 'hidden' }}
      >
        <div ref={recsScrollRef} style={{ height: '100%', overflowY: 'auto' }}>
          {/* Header row */}
          <div style={{
            padding: `clamp(28px, 4vw, 52px) ${pp} 0`,
          }}>
            <p style={{ color: '#D6B25E', fontSize: '9px', letterSpacing: '0.38em', fontWeight: 300 }}>RECOMMENDED</p>
          </div>

          {/* Content */}
          <div style={{ padding: `clamp(40px, 6vw, 80px) ${pp}` }}>
            <h2 style={{ color: '#fff', fontSize: 'clamp(24px, 3.5vw, 44px)', fontWeight: 200, letterSpacing: '0.1em', lineHeight: 1.3, marginBottom: 'clamp(40px, 6vw, 72px)' }}>
              한복을 입고<br />걷기 좋은 곳
            </h2>

            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1px', background: 'rgba(255,255,255,0.08)',
              borderRadius: '4px', overflow: 'hidden',
            }}>
              {SPOTS.map((spot, i) => (
                <div key={i} style={{ background: '#040404', overflow: 'hidden' }}>
                  {/* 장소 사진 */}
                  <div style={{ position: 'relative', width: '100%', paddingBottom: '64%', overflow: 'hidden' }}>
                    <Image
                      src={spot.bg}
                      alt={spot.name}
                      fill
                      sizes="33vw"
                      style={{ objectFit: 'cover', objectPosition: 'center' }}
                    />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 55%, rgba(0,0,0,0.45) 100%)' }} />
                  </div>
                  {/* 텍스트 */}
                  <div style={{ padding: 'clamp(16px, 2.4vw, 30px) clamp(18px, 3vw, 34px) clamp(24px, 3.8vw, 44px)' }}>
                    <span style={{ display: 'block', color: '#D6B25E', fontSize: '9px', letterSpacing: '0.25em', marginBottom: '10px', fontWeight: 300 }}>
                      {spot.num}
                    </span>
                    <p style={{ color: '#fff', fontSize: 'clamp(13px, 1.7vw, 17px)', fontWeight: 300, letterSpacing: '0.08em', lineHeight: 1.5, marginBottom: '10px' }}>
                      {spot.name}
                    </p>
                    <p style={{ color: 'rgba(255,255,255,0.38)', fontSize: '11px', fontWeight: 300, lineHeight: 1.8, letterSpacing: '0.04em', whiteSpace: 'pre-line' }}>
                      {spot.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Return CTA */}
          <div style={{ textAlign: 'center', padding: 'clamp(32px, 5vw, 60px) 0 clamp(48px, 7vw, 80px)' }}>
            <button
              onClick={handleClose}
              style={{
                background: 'transparent', border: '1px solid rgba(214,178,94,0.4)',
                borderRadius: '2px', padding: '13px 46px',
                color: '#D6B25E', fontSize: '11px', fontWeight: 400,
                letterSpacing: '0.25em', cursor: 'pointer', fontFamily: 'inherit',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#D6B25E'; e.currentTarget.style.color = '#000'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#D6B25E'; }}
            >
              컬렉션으로 돌아가기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

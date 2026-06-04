'use client';

export default function Footer() {
  return (
    <footer
      style={{
        background: '#111111',           /* 순수 검정에서 살짝 밝게 */
        borderTop: '1px solid rgba(255,255,255,0.1)',
        padding: 'clamp(48px, 7vw, 80px) clamp(24px, 5vw, 60px)',
      }}
    >
      <div
        className="max-w-7xl mx-auto"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '48px 40px',
        }}
      >
        {/* Brand */}
        <div>
          <h2
            style={{
              color: '#D6B25E',
              fontSize: 'clamp(22px, 3vw, 30px)',
              fontWeight: 200,
              letterSpacing: '0.16em',
              marginBottom: '8px',
            }}
          >
            가나다라
          </h2>
          <p
            style={{
              color: '#888',
              fontSize: '11px',
              letterSpacing: '0.2em',
              fontWeight: 300,
              textTransform: 'uppercase',
              marginBottom: '20px',
            }}
          >
            Deunghwa Haenggung
          </p>
          <p
            style={{
              color: '#444',
              fontSize: '12px',
              fontWeight: 300,
              letterSpacing: '0.04em',
              lineHeight: 1.7,
            }}
          >
            빛을 스치는, 천의 결
          </p>
        </div>

        {/* Store info */}
        <div>
          <p
            style={{
              color: '#D9D9D9',
              fontSize: '13px',
              fontWeight: 400,
              letterSpacing: '0.12em',
              marginBottom: '16px',
            }}
          >
            이춘섭 명인 한복
          </p>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <p style={{ color: '#888', fontSize: '12px', fontWeight: 300, letterSpacing: '0.04em', lineHeight: 1.6 }}>
              경기도 수원시 팔달구<br />
              행궁로 55, 행궁동
            </p>
          </div>
        </div>

        {/* Contact */}
        <div>
          <p
            style={{
              color: '#D9D9D9',
              fontSize: '13px',
              fontWeight: 400,
              letterSpacing: '0.12em',
              marginBottom: '16px',
            }}
          >
            연락처
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <a
              href="tel:031-000-0000"
              style={{
                color: '#888',
                fontSize: '12px',
                fontWeight: 300,
                letterSpacing: '0.06em',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#D6B25E')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#555')}
            >
              031-000-0000
            </a>
            <a
              href="mailto:info@deunghwa.kr"
              style={{
                color: '#888',
                fontSize: '12px',
                fontWeight: 300,
                letterSpacing: '0.06em',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#D6B25E')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#555')}
            >
              info@deunghwa.kr
            </a>
            <p style={{ color: '#444', fontSize: '11px', fontWeight: 300, letterSpacing: '0.04em', marginTop: '4px' }}>
              운영 10:00 — 18:00<br />
              (화요일 휴무)
            </p>
          </div>
        </div>

        {/* Instagram */}
        <div>
          <p
            style={{
              color: '#D9D9D9',
              fontSize: '13px',
              fontWeight: 400,
              letterSpacing: '0.12em',
              marginBottom: '16px',
            }}
          >
            인스타그램
          </p>
          <a
            href="https://instagram.com/deunghwa_haenggung"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: '#888',
              fontSize: '12px',
              fontWeight: 300,
              letterSpacing: '0.06em',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#D6B25E')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#555')}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            @deunghwa_haenggung
          </a>
          <p style={{ color: '#333', fontSize: '11px', fontWeight: 300, marginTop: '8px', letterSpacing: '0.04em', lineHeight: 1.6 }}>
            일상의 기록과<br />
            행궁의 이야기를 담습니다
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          maxWidth: '1280px',
          margin: '48px auto 0',
          paddingTop: '24px',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          alignItems: 'flex-start',
        }}
      >
        <p style={{ color: '#2a2a2a', fontSize: '11px', fontWeight: 300, letterSpacing: '0.08em' }}>
          © 2025 가나다라 · 이춘섭 명인 한복. All rights reserved.
        </p>
        <p style={{ color: '#222', fontSize: '10px', fontWeight: 300, letterSpacing: '0.06em' }}>
          사업자등록번호 000-00-00000 · 통신판매업신고 제0000-수원-0000호
        </p>
      </div>
    </footer>
  );
}

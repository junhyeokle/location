'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigate = (path: string) => {
    router.push(path);
    setMenuOpen(false);
  };

  const handleLogo = () => {
    if (pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      router.push('/');
    }
    setMenuOpen(false);
  };

  const navItems = [
    { label: '여정', path: '/journey' },
    { label: '꽃밭', path: '/garden' },
    { label: '길안내', path: '/map-guide' },
    { label: '한복', path: '/hanbok' },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
        background: scrolled ? 'rgba(0,0,0,0.7)' : 'transparent',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.04)' : 'none',
        transition: 'background 0.6s ease, border-color 0.6s ease',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 clamp(20px, 4vw, 48px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '64px',
        }}
      >
        {/* Logo */}
        <button
          onClick={handleLogo}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
            color: '#D6B25E',
            fontSize: 'clamp(14px, 1.8vw, 18px)',
            fontWeight: 200,
            letterSpacing: '0.22em',
            fontFamily: 'inherit',
          }}
        >
          이춘섭 명인 한복
        </button>

        {/* Desktop nav */}
        <nav
          className="hidden md:flex"
          style={{ alignItems: 'center', gap: 'clamp(20px, 2.5vw, 40px)' }}
        >
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: pathname === item.path ? '#D6B25E' : 'rgba(217,217,217,0.8)',
                fontSize: '11px',
                fontWeight: 300,
                letterSpacing: '0.2em',
                fontFamily: 'inherit',
                padding: '4px 0',
                transition: 'color 0.25s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#D6B25E')}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = pathname === item.path ? '#D6B25E' : 'rgba(217,217,217,0.8)';
              }}
            >
              {item.label}
            </button>
          ))}

          <button
            onClick={() => navigate('/contact')}
            style={{
              background: 'transparent',
              border: '1px solid rgba(214,178,94,0.45)',
              borderRadius: '2px',
              cursor: 'pointer',
              color: '#D6B25E',
              fontSize: '11px',
              fontWeight: 300,
              letterSpacing: '0.2em',
              fontFamily: 'inherit',
              padding: '7px 18px',
              transition: 'all 0.25s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(214,178,94,0.1)';
              e.currentTarget.style.borderColor = 'rgba(214,178,94,0.8)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.borderColor = 'rgba(214,178,94,0.45)';
            }}
          >
            예약 문의
          </button>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '8px',
            display: 'flex',
            flexDirection: 'column',
            gap: '5px',
          }}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                display: 'block',
                width: '22px',
                height: '1px',
                background: '#D9D9D9',
                transition: 'transform 0.3s ease, opacity 0.3s ease',
                transformOrigin: 'center',
                transform:
                  menuOpen && i === 0 ? 'rotate(45deg) translate(4px, 4px)' :
                  menuOpen && i === 1 ? 'scaleX(0)' :
                  menuOpen && i === 2 ? 'rotate(-45deg) translate(4px, -4px)' :
                  'none',
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            background: 'rgba(0,0,0,0.95)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderTop: '1px solid rgba(255,255,255,0.05)',
            padding: '28px clamp(20px, 4vw, 48px)',
            display: 'flex',
            flexDirection: 'column',
            gap: '22px',
          }}
        >
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: pathname === item.path ? '#D6B25E' : '#D9D9D9',
                fontSize: '14px',
                fontWeight: 300,
                letterSpacing: '0.18em',
                fontFamily: 'inherit',
                textAlign: 'left',
                padding: 0,
              }}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => navigate('/contact')}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#D9D9D9',
              fontSize: '14px',
              fontWeight: 300,
              letterSpacing: '0.18em',
              fontFamily: 'inherit',
              textAlign: 'left',
              padding: 0,
            }}
          >
            예약 문의
          </button>
        </div>
      )}
    </header>
  );
}

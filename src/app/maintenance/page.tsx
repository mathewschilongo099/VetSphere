import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'VetSphere is being upgraded',
  description: 'VetSphere is undergoing an upgrade and will be back soon.',
  robots: { index: false, follow: false },
};

// Shown to every visitor while MAINTENANCE_MODE is on (see src/middleware.ts).
// The fixed full-screen wrapper sits above the site header/footer from the
// root layout so only this message is visible.
export default function MaintenancePage() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: 24,
        color: '#f8fafc',
        background:
          'radial-gradient(circle at 20% 20%, #065f46 0%, #0f172a 55%, #020617 100%)',
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      }}
    >
      <style>{`
        @keyframes vs-spin { to { transform: rotate(360deg); } }
        @keyframes vs-slide { 0% { margin-left: -40%; } 100% { margin-left: 100%; } }
      `}</style>

      <main style={{ maxWidth: 760, width: '100%' }}>
        <div
          style={{
            letterSpacing: '0.35em',
            textTransform: 'uppercase',
            fontSize: '0.85rem',
            color: '#6ee7b7',
            marginBottom: 28,
          }}
        >
          VetSphere
        </div>

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#34d399"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          style={{
            width: 96,
            height: 96,
            margin: '0 auto 28px',
            display: 'block',
            animation: 'vs-spin 8s linear infinite',
          }}
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>

        <h1
          style={{
            fontSize: 'clamp(2.4rem, 8vw, 4.8rem)',
            lineHeight: 1.05,
            fontWeight: 800,
            margin: '0 0 20px',
          }}
        >
          We’re{' '}
          <span
            style={{
              background: 'linear-gradient(90deg, #34d399, #38bdf8)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Upgrading
          </span>
        </h1>

        <p
          style={{
            fontSize: 'clamp(1.05rem, 2.6vw, 1.35rem)',
            lineHeight: 1.6,
            color: '#f1f5f9',
            fontWeight: 600,
            maxWidth: 620,
            margin: '0 auto 14px',
          }}
        >
          Thank you for visiting VetSphere.
        </p>
        <p
          style={{
            fontSize: 'clamp(1.05rem, 2.6vw, 1.35rem)',
            lineHeight: 1.6,
            color: '#cbd5e1',
            maxWidth: 620,
            margin: '0 auto 14px',
          }}
        >
          We’re upgrading the site to give you better, more reliable veterinary
          information. We’ll be back very soon.
        </p>

        <div
          style={{
            height: 6,
            maxWidth: 320,
            margin: '32px auto 14px',
            borderRadius: 99,
            background: '#1e293b',
            overflow: 'hidden',
          }}
        >
          <i
            style={{
              display: 'block',
              height: '100%',
              width: '40%',
              borderRadius: 99,
              background: 'linear-gradient(90deg, #34d399, #38bdf8)',
              animation: 'vs-slide 2.2s ease-in-out infinite',
            }}
          />
        </div>

        <p style={{ fontSize: '0.9rem', color: '#64748b', marginTop: 26 }}>
          Please check back shortly. We appreciate your patience and support.
        </p>
      </main>
    </div>
  );
}

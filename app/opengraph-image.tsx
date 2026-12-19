import { ImageResponse } from 'next/og'

export const alt = 'Adnan Studios — product and conversion design and development studio'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0a0a0a',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            background:
              'radial-gradient(ellipse at 85% 15%, rgba(52,169,131,0.28), transparent 50%), radial-gradient(ellipse at 10% 90%, rgba(52,169,131,0.12), transparent 45%)',
          }}
        />
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            position: 'relative',
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              background: '#34A983',
              display: 'flex',
            }}
          />
          <div
            style={{
              display: 'flex',
              fontSize: 22,
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.45)',
            }}
          >
            Product & Conversion Studio
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
            position: 'relative',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: 84,
              fontWeight: 600,
              letterSpacing: '-0.04em',
              color: '#ffffff',
              lineHeight: 1.02,
            }}
          >
            Adnan Studios
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 48,
              fontWeight: 600,
              letterSpacing: '-0.03em',
              color: '#ffffff',
              lineHeight: 1.05,
            }}
          >
            Product & conversion, designed to ship.
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 8,
              fontSize: 28,
              color: 'rgba(255,255,255,0.5)',
              maxWidth: 820,
              lineHeight: 1.35,
            }}
          >
            Strategy, UX/UI, and production engineering. Packages from $5,000.
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: 28,
            color: 'rgba(255,255,255,0.4)',
            fontSize: 22,
            position: 'relative',
          }}
        >
          <div style={{ display: 'flex' }}>adnanstudios.com</div>
          <div style={{ display: 'flex', color: '#34A983' }}>Book a call</div>
        </div>
      </div>
    ),
    { ...size }
  )
}

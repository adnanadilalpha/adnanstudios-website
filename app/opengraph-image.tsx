import { ImageResponse } from 'next/og'
import { siteConfig } from './lib/site'

export const runtime = 'edge'
export const alt = 'Adnan Studios — landing page design and development studio'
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
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse at 85% 15%, rgba(52,169,131,0.28), transparent 50%), radial-gradient(ellipse at 10% 90%, rgba(52,169,131,0.12), transparent 45%)',
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              background: '#34A983',
            }}
          />
          <div
            style={{
              fontSize: 22,
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.45)',
            }}
          >
            Landing Page Design Studio
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div
            style={{
              fontSize: 84,
              fontWeight: 600,
              letterSpacing: '-0.04em',
              color: '#ffffff',
              lineHeight: 1.02,
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              fontSize: 48,
              fontWeight: 600,
              letterSpacing: '-0.03em',
              color: '#ffffff',
              lineHeight: 1.05,
            }}
          >
            Landing pages designed to{' '}
            <span style={{ color: '#34A983' }}>convert.</span>
          </div>
          <div
            style={{
              marginTop: 8,
              fontSize: 28,
              color: 'rgba(255,255,255,0.5)',
              maxWidth: 820,
              lineHeight: 1.35,
            }}
          >
            Figma to a live Next.js or WordPress page. Packages from $1K.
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
          }}
        >
          <div>adnanstudios.com</div>
          <div style={{ color: '#34A983' }}>Book a call</div>
        </div>
      </div>
    ),
    { ...size }
  )
}

import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Infysmart — Security & Technology Solutions';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#020617',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '80px',
          position: 'relative',
        }}
      >
        {/* Orange accent bar */}
        <div
          style={{
            width: 64,
            height: 6,
            background: '#f97316',
            borderRadius: 3,
            marginBottom: 40,
            display: 'flex',
          }}
        />

        {/* Brand name */}
        <div
          style={{
            color: 'white',
            fontSize: 76,
            fontWeight: 800,
            letterSpacing: '-3px',
            display: 'flex',
            marginBottom: 16,
            lineHeight: 1,
          }}
        >
          Infysmart
        </div>

        {/* Tagline */}
        <div
          style={{
            color: '#94a3b8',
            fontSize: 30,
            display: 'flex',
            marginBottom: 48,
          }}
        >
          Security &amp; Technology Solutions
        </div>

        {/* Gov badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            background: '#1e293b',
            border: '1px solid #334155',
            borderRadius: 100,
            padding: '14px 28px',
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 5,
              background: '#22c55e',
              display: 'flex',
            }}
          />
          <span style={{ color: '#94a3b8', fontSize: 22, display: 'flex' }}>
            Govt-Approved Vendor · Tamil Nadu &amp; Karnataka
          </span>
        </div>

        {/* Domain */}
        <div
          style={{
            position: 'absolute',
            bottom: 60,
            right: 80,
            color: '#334155',
            fontSize: 24,
            display: 'flex',
          }}
        >
          infysmart.com
        </div>
      </div>
    ),
    { ...size }
  );
}

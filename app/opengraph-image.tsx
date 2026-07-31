import { ImageResponse } from 'next/og';

import { SITE } from '@/content/site';

export const alt = SITE.ogTitle;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const OpengraphImage = () =>
  new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#1E1E1E',
        color: '#F7F5F0',
        fontFamily: 'Georgia, serif',
        textAlign: 'center',
        padding: 80,
      }}
    >
      <svg fill="#B46A4C" height="150" viewBox="0 0 72 120" width="90">
        <path d="M43 2C55 15 58 31 51 43C44 55 28 62 22 75C17 87 20 100 31 110C14 105 4 92 6 76C8 60 20 49 31 39C42 29 47 16 43 2Z" />
        <path d="M55 47C66 59 69 74 64 87C59 100 48 109 33 112C41 103 42 93 39 83C36 72 44 58 55 47Z" />
      </svg>
      <div style={{ fontSize: 68, marginTop: 32 }}>Heat, as it was dreamt.</div>
      <div style={{ fontSize: 24, marginTop: 24, color: '#C9B9A4', letterSpacing: 6 }}>
        ÁLOM SAUNAS · ENGLAND
      </div>
    </div>,
    size,
  );

export default OpengraphImage;

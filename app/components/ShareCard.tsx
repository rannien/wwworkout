import { SITE_NAME } from '@/lib/site';

export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 };

interface ShareCardProps {
  headline: string;
  subline: string;
  footer: string;
}

export default function ShareCard({ headline, subline, footer }: ShareCardProps) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 36,
        padding: '0 80px',
        background: 'linear-gradient(135deg, #18181b 0%, #09090b 100%)',
        color: '#fafafa',
        textAlign: 'center',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <svg width="88" height="88" viewBox="0 0 64 64">
          <rect width="64" height="64" rx="16" fill="#27272a" />
          <polyline
            points="12,20 22,45 32,26 42,45 52,20"
            fill="none"
            stroke="#fb923c"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span style={{ fontSize: 56, letterSpacing: -2 }}>{SITE_NAME}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', fontSize: 72, letterSpacing: -3 }}>
        <span>{headline}</span>
        <span style={{ color: '#a1a1aa' }}>{subline}</span>
      </div>
      <span style={{ fontSize: 28, color: '#fb923c' }}>{footer}</span>
    </div>
  );
}

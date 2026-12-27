// The picture shown when a CamperFlow link is shared (WhatsApp, LinkedIn, Facebook, Slack…),
// in the page's language. Used by every page under /[locale].

import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {ImageResponse} from 'next/og';
import {getTranslations} from 'next-intl/server';

export const alt = 'CamperFlow';
export const size = {width: 1200, height: 630};
export const contentType = 'image/png';

export default async function Image({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: 'hero'});
  const logo = await readFile(join(process.cwd(), 'public/screenshots/logo.png'));
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #f8fafc 0%, #e0ebff 100%)',
          color: '#0f172a',
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={88} height={88} style={{borderRadius: 20}} alt="" />
          <div style={{fontSize: 52, fontWeight: 700, letterSpacing: -1}}>CamperFlow</div>
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 20}}>
          <div style={{fontSize: 64, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1.5}}>{t('heroHeadline')}</div>
          <div style={{fontSize: 34, color: '#2563eb', fontWeight: 600}}>{t('heroBadge')}</div>
        </div>
      </div>
    ),
    size,
  );
}

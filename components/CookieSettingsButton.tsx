'use client';

import {openConsentSettings} from '@/lib/consent';

/** Footer link that opens the cookie banner again, so the choice can be changed at any time. */
export default function CookieSettingsButton({label}: {label: string}) {
  return (
    <button
      type="button"
      onClick={openConsentSettings}
      className="text-[13px] hover:text-[#0f172a] transition-colors text-left"
      style={{color: '#475569'}}
    >
      {label}
    </button>
  );
}

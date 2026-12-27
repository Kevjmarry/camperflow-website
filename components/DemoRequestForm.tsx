'use client';

import {useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {trackEvent} from '@/lib/consent';

type State = 'idle' | 'submitting' | 'success' | 'error';

const inputBase: React.CSSProperties = {
  width: '100%',
  padding: '10px 14px',
  borderRadius: '10px',
  border: '1px solid var(--border-light)',
  backgroundColor: 'var(--surface-white)',
  color: 'var(--on-light-primary)',
  fontSize: '14px',
  lineHeight: '1.5',
  outline: 'none',
  transition: 'border-color 0.15s',
};

export default function DemoRequestForm() {
  const t = useTranslations('contactForm');
  const locale = useLocale();
  const [state, setState] = useState<State>('idle');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [fleetSize, setFleetSize] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({name, email, fleetSize, message}),
      });
      if (!res.ok) throw new Error('Request failed');
      setState('success');
      // Analytics (only with consent): the site language ("language" is reserved by gtag), never what was typed in the form.
      trackEvent('generate_lead', {site_language: locale});
    } catch {
      setState('error');
    }
  }

  if (state === 'success') {
    return (
      <div
        className="rounded-2xl border p-8 text-center"
        style={{
          borderColor: 'var(--border-blue-light)',
          backgroundColor: 'var(--surface-white)',
          boxShadow: '0 2px 12px rgba(15,23,42,0.06)',
        }}
      >
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-4"
          style={{backgroundColor: 'rgba(37,99,235,0.08)'}}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M4.5 10.5l4 4 7-8" stroke="#2563eb" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="text-[16px] font-semibold mb-2" style={{color: 'var(--on-light-primary)'}}>
          {t('successTitle')}
        </div>
        <p className="text-[14px]" style={{color: 'var(--on-light-muted)'}}>
          {t('successBody')}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border p-6 flex flex-col gap-4"
      style={{
        borderColor: 'var(--border-blue-light)',
        backgroundColor: 'var(--surface-white)',
        boxShadow: '0 2px 12px rgba(15,23,42,0.06)',
      }}
    >
      {/* Name + Email row */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-[12px] font-semibold" style={{color: 'var(--on-light-secondary)'}}>
            {t('nameLabel')} <span style={{color: '#ef4444'}}>*</span>
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder={t('namePlaceholder')}
            style={inputBase}
            onFocus={e => { e.currentTarget.style.borderColor = 'var(--blue-brand)'; }}
            onBlur={e => { e.currentTarget.style.borderColor = 'var(--border-light)'; }}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-[12px] font-semibold" style={{color: 'var(--on-light-secondary)'}}>
            {t('emailLabel')} <span style={{color: '#ef4444'}}>*</span>
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder={t('emailPlaceholder')}
            style={inputBase}
            onFocus={e => { e.currentTarget.style.borderColor = 'var(--blue-brand)'; }}
            onBlur={e => { e.currentTarget.style.borderColor = 'var(--border-light)'; }}
          />
        </div>
      </div>

      {/* Fleet size */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[12px] font-semibold" style={{color: 'var(--on-light-secondary)'}}>
          {t('fleetSizeLabel')}
        </label>
        <select
          value={fleetSize}
          onChange={e => setFleetSize(e.target.value)}
          style={{...inputBase, appearance: 'auto', color: fleetSize ? 'var(--on-light-primary)' : 'var(--on-light-muted)'}}
          onFocus={e => { e.currentTarget.style.borderColor = 'var(--blue-brand)'; }}
          onBlur={e => { e.currentTarget.style.borderColor = 'var(--border-light)'; }}
        >
          <option value="" disabled>{t('fleetSizePlaceholder')}</option>
          <option value="1-3">{t('fleetSize1')}</option>
          <option value="4-10">{t('fleetSize4')}</option>
          <option value="11-30">{t('fleetSize11')}</option>
          <option value="31+">{t('fleetSize31')}</option>
        </select>
      </div>

      {/* Message */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[12px] font-semibold" style={{color: 'var(--on-light-secondary)'}}>
          {t('messageLabel')}
        </label>
        <textarea
          value={message}
          onChange={e => setMessage(e.target.value)}
          placeholder={t('messagePlaceholder')}
          rows={4}
          style={{...inputBase, resize: 'vertical'}}
          onFocus={e => { e.currentTarget.style.borderColor = 'var(--blue-brand)'; }}
          onBlur={e => { e.currentTarget.style.borderColor = 'var(--border-light)'; }}
        />
      </div>

      {/* Submit */}
      <div className="flex flex-col gap-3">
        <button
          type="submit"
          disabled={state === 'submitting'}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] transition-colors"
          style={{opacity: state === 'submitting' ? 0.7 : 1, cursor: state === 'submitting' ? 'not-allowed' : 'pointer'}}
        >
          {state === 'submitting' ? (
            <>
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.25" />
                <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
              {t('submitting')}
            </>
          ) : (
            <>
              {t('submit')}
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <path d="M3 8h10M8 3l5 5-5 5" />
              </svg>
            </>
          )}
        </button>

        {state === 'error' && (
          <p className="text-[13px] text-center" style={{color: '#ef4444'}}>
            {t('errorBody')}
          </p>
        )}
      </div>
    </form>
  );
}

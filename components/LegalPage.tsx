import {getLocale, getTranslations} from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {LEGAL_DETAILS, LEGAL_EFFECTIVE_DATE, fillLegal, legalTodo, type LegalSection} from '@/lib/legal';

function Paragraph({text, vars}: {text: string; vars: Record<string, string>}) {
  const todo = legalTodo(text);
  if (todo) {
    // TODO(legal): shown on the page until the detail in lib/legal.ts is filled in.
    return (
      <p
        className="text-[14px] leading-relaxed rounded-lg px-4 py-3 border border-dashed"
        style={{backgroundColor: '#fffbeb', borderColor: '#f59e0b', color: '#92400e'}}
      >
        <strong>TODO:</strong> {todo}
      </p>
    );
  }
  return (
    <p className="text-[16px] leading-relaxed" style={{color: 'var(--on-light-secondary)'}}>
      {fillLegal(text, vars)}
    </p>
  );
}

export default async function LegalPage({page}: {page: 'terms' | 'privacy'}) {
  const t = await getTranslations(`legal.${page}`);
  const tLegal = await getTranslations('legal');
  const sections = t.raw('sections') as LegalSection[];
  const locale = await getLocale();
  const vars: Record<string, string> = {...LEGAL_DETAILS};
  vars.updated = new Intl.DateTimeFormat(locale, {dateStyle: 'long', timeZone: 'UTC'}).format(new Date(LEGAL_EFFECTIVE_DATE));
  vars.address = fillLegal(tLegal.raw('address') as string, vars);
  vars.registration = fillLegal(tLegal.raw('registration') as string, vars);

  return (
    <div style={{background: 'var(--surface-light)'}}>
      <Navbar />
      <main>
        <section className="pt-20 pb-6">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 lg:pt-8">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[12px] font-semibold mb-6 border"
              style={{
                backgroundColor: 'var(--surface-blue-pale)',
                borderColor: 'var(--border-blue-light)',
                color: 'var(--blue-brand)',
              }}
            >
              <div className="w-1.5 h-1.5 rounded-full" style={{backgroundColor: 'var(--blue-brand)'}} />
              {tLegal('badge')}
            </div>
            <h1
              className="text-[36px] sm:text-[44px] font-bold leading-[1.1] tracking-tight mb-4 hyphens-auto [overflow-wrap:anywhere]"
              style={{color: 'var(--on-light-primary)'}}
            >
              {t('title')}
            </h1>
            <p className="text-[18px] leading-relaxed mb-3" style={{color: 'var(--on-light-secondary)'}}>
              {fillLegal(t.raw('intro') as string, vars)}
            </p>
            <p className="text-[13px]" style={{color: 'var(--on-light-muted)'}}>
              {fillLegal(tLegal.raw('updated') as string, vars)}
            </p>
          </div>
        </section>

        <section className="pb-20 lg:pb-28">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <ol className="space-y-10">
              {sections.map((s, i) => (
                <li key={i}>
                  <h2 className="text-[20px] font-semibold mb-3" style={{color: 'var(--on-light-primary)'}}>
                    {i + 1}. {s.h}
                  </h2>
                  <div className="space-y-3">
                    {s.p?.map((text, j) => <Paragraph key={`p${j}`} text={text} vars={vars} />)}
                    {s.items && (
                      <ul className="list-disc pl-5 space-y-2 text-[16px] leading-relaxed" style={{color: 'var(--on-light-secondary)'}}>
                        {s.items.map((text, j) => <li key={j}>{fillLegal(text, vars)}</li>)}
                      </ul>
                    )}
                    {s.after?.map((text, j) => <Paragraph key={`a${j}`} text={text} vars={vars} />)}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

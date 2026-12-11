import ScreenshotFrame from '@/components/ScreenshotFrame';

type Props = {
  /** Leave out until the real screenshot exists; a placeholder is shown instead. */
  src?: string;
  width?: number;
  height?: number;
  url: string;
  label: string;
  desc: string;
  placeholderLabel: string;
  viewLabel: string;
  frameHeight?: number;
};

/** Browser-chrome card with a screenshot (or placeholder) and a caption. */
export default function ScreenshotCard({src, width, height, url, label, desc, placeholderLabel, viewLabel, frameHeight = 220}: Props) {
  return (
    <div
      data-reveal=""
      className="rounded-2xl overflow-hidden border"
      style={{borderColor: 'var(--border-light)', backgroundColor: 'var(--surface-white)', boxShadow: '0 4px 24px rgba(15,23,42,0.06)'}}
    >
      <div
        className="flex items-center gap-2 px-3 py-2 border-b"
        style={{backgroundColor: 'var(--surface-light)', borderColor: 'var(--border-light)'}}
      >
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full" style={{backgroundColor: '#fca5a5'}} />
          <div className="w-2 h-2 rounded-full" style={{backgroundColor: '#fcd34d'}} />
          <div className="w-2 h-2 rounded-full" style={{backgroundColor: '#86efac'}} />
        </div>
        <div className="flex-1 text-center text-[10px] font-mono truncate" style={{color: 'var(--on-light-muted)'}}>
          camperflow.io/{url}
        </div>
      </div>
      <ScreenshotFrame
        src={src}
        alt={label}
        width={width}
        height={height}
        containerStyle={{height: `${frameHeight}px`}}
        viewLabel={viewLabel}
        placeholderLabel={placeholderLabel}
      />
      <div className="px-4 py-3.5 border-t" style={{borderColor: 'var(--border-light)'}}>
        <div className="text-[13px] font-semibold mb-1" style={{color: 'var(--on-light-primary)'}}>
          {label}
        </div>
        <div className="text-[12px] leading-relaxed" style={{color: 'var(--on-light-muted)'}}>
          {desc}
        </div>
      </div>
    </div>
  );
}

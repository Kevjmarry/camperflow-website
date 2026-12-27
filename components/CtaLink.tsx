import {Link} from '@/navigation';

type Props = {href: string; className?: string; style?: React.CSSProperties; children: React.ReactNode};

/**
 * A button link that is a localized Link for site pages and a plain <a> for full addresses,
 * such as the free-trial signup on app.camperflow.io.
 */
export default function CtaLink({href, className, style, children}: Props) {
  if (href.startsWith('http')) {
    return (
      <a href={href} className={className} style={style}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} style={style}>
      {children}
    </Link>
  );
}

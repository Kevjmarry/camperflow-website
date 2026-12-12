import LegalPage from '@/components/LegalPage';
import {pageMetadata} from '@/lib/metadata';

export function generateMetadata({params}: {params: Promise<{locale: string}>}) {
  return pageMetadata(params, 'terms');
}

export default function TermsPage() {
  return <LegalPage page="terms" />;
}

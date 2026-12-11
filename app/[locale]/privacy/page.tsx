import LegalPage from '@/components/LegalPage';
import {pageMetadata} from '@/lib/metadata';

export function generateMetadata({params}: {params: Promise<{locale: string}>}) {
  return pageMetadata(params, 'privacy');
}

export default function PrivacyPage() {
  return <LegalPage page="privacy" />;
}

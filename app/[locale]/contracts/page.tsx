import AddOnProductPage from '@/components/AddOnProductPage';
import {pageMetadata} from '@/lib/metadata';

export function generateMetadata({params}: {params: Promise<{locale: string}>}) {
  return pageMetadata(params, 'contracts');
}

// TODO(screenshot): add src/width/height to each entry once the screenshots exist.
export default function ContractsPage() {
  return (
    <AddOnProductPage
      namespace="contractsPage"
      addOn="contracts"
      className="contracts-page"
      screenshots={[
        {url: 'contracts/sign'},
        {url: 'bookings/evidence'},
        {url: 'settings/drivers'},
      ]}
    />
  );
}

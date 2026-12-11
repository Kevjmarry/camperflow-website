import AddOnProductPage from '@/components/AddOnProductPage';
import {pageMetadata} from '@/lib/metadata';

export function generateMetadata({params}: {params: Promise<{locale: string}>}) {
  return pageMetadata(params, 'onlineBooking');
}

// TODO(screenshot): add src/width/height to each entry once the screenshots exist.
export default function OnlineBookingPage() {
  return (
    <AddOnProductPage
      namespace="onlineBookingPage"
      addOn="booking"
      className="online-booking-page"
      screenshots={[
        {url: 'widget'},
        {url: 'requests'},
        {url: 'pricing/seasons'},
        {url: 'settings/widget'},
        {url: 'reports/sources'},
      ]}
    />
  );
}

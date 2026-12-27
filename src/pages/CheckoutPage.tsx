import PageLayout from '../layouts/PageLayout'
import CheckoutForm from '../components/forms/CheckoutForm'
export function CheckoutPage() {
  return <PageLayout title="Practice checkout" subtitle="Review a sample order. No payment, shipping or personal details are needed." headerBg="teal">
    <div className="mx-auto max-w-2xl">

      <CheckoutForm/>
    </div>
  </PageLayout>
}

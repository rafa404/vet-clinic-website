import PageLayout from '../layouts/PageLayout'
import AppointmentForm from '../components/forms/AppointmentForm'
export function AppointmentPage() {
  return <PageLayout title="Try a visit" subtitle="Choose a sample pet and a time. Nothing is scheduled." headerBg="teal">
    <div className="mx-auto max-w-2xl">

      <AppointmentForm/>
    </div>
  </PageLayout>
}

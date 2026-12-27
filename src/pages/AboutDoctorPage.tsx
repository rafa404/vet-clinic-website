import PageLayout from '../layouts/PageLayout'
import { Link } from 'react-router-dom'
export function AboutDoctorPage() {
 return <PageLayout title="The veterinary team" subtitle="This fictional profile demonstrates a clinic introduction.">
   <div className="max-w-2xl space-y-3 leading-relaxed"><h2 className="mb-3 text-2xl font-bold">A first visit with Pip</h2><p>The example clinician starts with a few questions about Pip’s daily routine. A receptionist handles the schedule and a nurse helps Pip settle in.</p><div className="pt-6"><Link to="/appointment" className="demo-action">Try a visit</Link></div></div>
 </PageLayout>
}

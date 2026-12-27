import PageLayout from '../layouts/PageLayout'
import { Link } from 'react-router-dom'
export function MediaPage() {
 return <PageLayout title="Practice news" subtitle="Fictional updates for a sample clinic.">
   <div className="max-w-2xl space-y-3 leading-relaxed"><h2 className="mb-3 text-2xl font-bold">A quieter waiting room</h2><p>For our imaginary open day, the team set aside separate spaces for cats and dogs. Pip got a window seat.</p><h2 className="mb-3 mt-6 text-2xl font-bold">Meet the team</h2><p>Follow the sample visit from reception to checkup.</p><Link className="underline" to="/about-doctor">See the team profile</Link><div className="pt-6"><Link to="/appointment" className="demo-action">Try a visit</Link></div></div>
 </PageLayout>
}

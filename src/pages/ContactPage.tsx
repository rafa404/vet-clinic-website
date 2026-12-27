import PageLayout from '../layouts/PageLayout'
import { Link } from 'react-router-dom'
export function ContactPage() {
 return <PageLayout title="About this demo" subtitle="Fern & Paw is a fictional clinic.">
   <div className="max-w-2xl space-y-3 leading-relaxed"><h2 className="mb-3 text-2xl font-bold">No live reception desk</h2><p>The store, appointments and questions are local simulations. Nobody monitors this site. For real care, contact a veterinarian directly.</p><div className="pt-6"><Link to="/appointment" className="demo-action">Try a visit</Link></div></div>
 </PageLayout>
}

import { Link } from 'react-router-dom'

import { PageMeta } from '../components/PageMeta.tsx'

export const NotFoundPage: React.FC = () => {
  return (
    <section className="section-padding bg-white">
      <PageMeta
        title="Page Not Found | Fern & Paw"
        description="The requested Fern & Paw public website page could not be found."
      />
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-bold uppercase tracking-wide text-brand-teal-700">404</p>
        <h1 className="mt-3 text-4xl font-extrabold text-navy-900">Page not found</h1>
        <p className="mt-4 text-navy-600">The page you requested is not available on the public clinic website.</p>
        <Link to="/" className="btn-primary mt-8">
          Back to Home
        </Link>
      </div>
    </section>
  )
}

export default NotFoundPage

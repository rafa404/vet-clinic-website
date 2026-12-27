import PageLayout from '../layouts/PageLayout'
import ReviewForm from '../components/forms/ReviewForm'
export function ReviewsPage() {
  return <PageLayout title="Example reviews" subtitle="These comments are fictional. Your preview stays on this page." headerBg="teal">
    <div className="mx-auto max-w-2xl">
      <div className="mb-8 space-y-4">
        <blockquote>“I could pick a quiet afternoon slot for Pip.” <cite>Sample visitor A</cite></blockquote>
        <blockquote>“The service list helped me find the grooming section.” <cite>Sample visitor B</cite></blockquote>
      </div>
      <ReviewForm/>
    </div>
  </PageLayout>
}

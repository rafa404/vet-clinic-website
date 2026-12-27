import PageLayout from '../layouts/PageLayout'
import AskQuestionForm from '../components/forms/AskQuestionForm'
export function AskQuestionPage() {
  return <PageLayout title="Ask a question" subtitle="Try writing a question about an imaginary pet. No message leaves this page." headerBg="teal">
    <div className="mx-auto max-w-2xl">

      <AskQuestionForm/>
    </div>
  </PageLayout>
}

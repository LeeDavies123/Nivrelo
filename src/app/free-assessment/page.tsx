import type { Metadata } from 'next'
import { AssessmentFlow } from '@/components/AssessmentFlow'

export const metadata: Metadata = {
  title: 'Free AI Maturity Assessment | Nivrelo',
  description: '5 minutes, 10 questions, an instant personalised AI Maturity Score for your business.',
}

export default function FreeAssessmentPage() {
  return (
    <main className="bg-[#1B2B4B] min-h-screen px-6 py-20">
      <AssessmentFlow />
    </main>
  )
}

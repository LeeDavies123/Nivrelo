import type { Metadata } from 'next'
import { PageHeader } from '@/components/PageHeader'

export const metadata: Metadata = {
  title: 'Privacy Policy | Nivrelo',
  description: 'What Nivrelo collects, why, and how it is protected.',
}

const sections = [
  {
    title: 'What we collect',
    body: 'When you complete the free AI Maturity Assessment, we collect your name, company name, email address, optional phone number, and your answers to the assessment questions.',
  },
  {
    title: 'Why we collect it',
    body: "To send you your results, and — with your consent — to follow up about Nivrelo's services.",
  },
  {
    title: 'Lawful basis',
    body: 'Consent, captured via the checkbox at the point you submit the assessment.',
  },
  {
    title: 'Where it is stored',
    body: '[Pending confirmation — Ivan/Lee] Your data is stored in Supabase. The exact data residency region will be confirmed and stated here before this page is treated as final.',
  },
  {
    title: 'How long we keep it',
    body: '[Pending confirmation — Ivan/Lee] A defined retention period is being finalised. This section will state the exact period once approved.',
  },
  {
    title: 'Your rights',
    body: 'You can ask to access, correct, or erase the data we hold about you at any time. Contact us at privacy@nivrelo.com to make a request.',
  },
  {
    title: 'Who else sees it',
    body: "Internal only — your data is visible to the Nivrelo team members handling follow-up and reporting. We don't share it with any third party beyond what's listed in our Approved Tools Register.",
  },
]

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-[#1B2B4B] min-h-screen px-6 py-20">
      <div className="max-w-2xl mx-auto">
        <PageHeader eyebrow="Legal" title="Privacy policy" maxWidth="max-w-xl" />

        <div className="flex flex-col gap-10">
          {sections.map((section, i) => (
            <div key={section.title}>
              <h2 className="font-manrope text-white text-lg font-bold mb-2">
                {i + 1}. {section.title}
              </h2>
              <p className="text-white/65 text-[14.5px] leading-relaxed">{section.body}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}

import { Hero } from '@/components/Hero'
import { ProvenInside } from '@/components/hero/ProvenInside'
import { ValueProposition } from '@/components/ValueProposition'
import { WorkforceShowcase } from '@/components/WorkforceShowcase'
import { WorkforceWorkshopDemo } from '@/components/WorkforceWorkshopDemo'
import { HowItWorks } from '@/components/HowItWorks'
import { Trust } from '@/components/Trust'
import { FinalCTA } from '@/components/FinalCTA'
import { Integrations } from '@/components/Integrations'

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProvenInside />
      <ValueProposition />
      <WorkforceShowcase />
      <WorkforceWorkshopDemo />
      <HowItWorks />
      <Trust />
      <Integrations />
      <FinalCTA />
    </>
  )
}
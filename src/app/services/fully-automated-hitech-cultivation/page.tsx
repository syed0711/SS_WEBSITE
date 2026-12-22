import ServiceDetail from '@/components/ServiceDetail'
import { serviceMetadata } from '@/data/services'

export const metadata = serviceMetadata('fully-automated-hitech-cultivation')

export default function FullyAutomatedHitechCultivation() {
  return <ServiceDetail slug="fully-automated-hitech-cultivation" />
}

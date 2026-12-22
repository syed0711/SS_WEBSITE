import ServiceDetail from '@/components/ServiceDetail'
import { serviceMetadata } from '@/data/services'

export const metadata = serviceMetadata('mist-chamber')

export default function MistChamber() {
  return <ServiceDetail slug="mist-chamber" />
}

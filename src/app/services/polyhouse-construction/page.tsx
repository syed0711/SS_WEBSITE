import ServiceDetail from '@/components/ServiceDetail'
import { serviceMetadata } from '@/data/services'

export const metadata = serviceMetadata('polyhouse-construction')

export default function PolyhouseConstruction() {
  return <ServiceDetail slug="polyhouse-construction" />
}

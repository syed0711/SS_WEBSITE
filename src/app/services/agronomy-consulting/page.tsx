import ServiceDetail from '@/components/ServiceDetail'
import { serviceMetadata } from '@/data/services'

export const metadata = serviceMetadata('agronomy-consulting')

export default function AgronomyConsulting() {
  return <ServiceDetail slug="agronomy-consulting" />
}

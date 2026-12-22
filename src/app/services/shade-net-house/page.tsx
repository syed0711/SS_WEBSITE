import ServiceDetail from '@/components/ServiceDetail'
import { serviceMetadata } from '@/data/services'

export const metadata = serviceMetadata('shade-net-house')

export default function ShadeNetHouse() {
  return <ServiceDetail slug="shade-net-house" />
}

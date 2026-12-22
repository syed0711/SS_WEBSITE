import ServiceDetail from '@/components/ServiceDetail'
import { serviceMetadata } from '@/data/services'

export const metadata = serviceMetadata('green-house')

export default function GreenHouse() {
  return <ServiceDetail slug="green-house" />
}

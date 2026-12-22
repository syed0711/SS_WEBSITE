import ServiceDetail from '@/components/ServiceDetail'
import { serviceMetadata } from '@/data/services'

export const metadata = serviceMetadata('solar-dryer')

export default function SolarDryer() {
  return <ServiceDetail slug="solar-dryer" />
}

import ServiceDetail from '@/components/ServiceDetail'
import { serviceMetadata } from '@/data/services'

export const metadata = serviceMetadata('hydroponics-setup')

export default function HydroponicsSetup() {
  return <ServiceDetail slug="hydroponics-setup" />
}

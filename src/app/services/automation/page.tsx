import ServiceDetail from '@/components/ServiceDetail'
import { serviceMetadata } from '@/data/services'

export const metadata = serviceMetadata('automation')

export default function AutomationSolutions() {
  return <ServiceDetail slug="automation" />
}

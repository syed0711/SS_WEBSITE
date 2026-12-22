import ServiceDetail from '@/components/ServiceDetail'
import { serviceMetadata } from '@/data/services'

export const metadata = serviceMetadata('poly-carbonate-solar-dryer')

export default function PolyCarbonateSolarDryer() {
  return <ServiceDetail slug="poly-carbonate-solar-dryer" />
}

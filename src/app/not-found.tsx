import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="wrap py-24">
      <h1>We could not find that page</h1>
      <p className="mt-4 text-lg text-muted">It may have moved. The catalogue is a good place to start again.</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link href="/products" className="btn-leaf">See all products</Link>
        <Link href="/contact" className="btn-line">Contact us</Link>
      </div>
    </div>
  )
}

import type { Metadata } from 'next'
import PageHeader from '@/components/ui/PageHeader'

export const metadata: Metadata = {
  title: 'Terms of service',
  description: 'Terms for using this website and buying from S & S Agencies.',
  alternates: { canonical: '/terms' },
}

export default function Terms() {
  return (
    <>
      <PageHeader title="Terms of service" intro="Please read these terms before using our services or buying our products." />
      <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
        {/* Acceptance of Terms */}
        <section className="mb-10">
          <h2 className="mb-4 text-2xl sm:text-2xl">1. Acceptance of Terms</h2>
          <p>
            By accessing and using the services of S &amp; S Agencies, you accept and agree to be bound by the terms and provisions of this agreement.
            These terms apply to all visitors, users, and others who access or use our agricultural products and services.
          </p>
        </section>

        {/* Products & Services */}
        <section className="mb-10">
          <h2 className="mb-4 text-2xl sm:text-2xl">2. Products &amp; Services</h2>
          <div className="space-y-4">
            <p>
              S &amp; S Agencies provides agricultural solutions including shade nets, mulch films, greenhouse accessories, pond liners,
              and related services such as polyhouse construction, hydroponics setup, and agricultural consulting.
            </p>
            <p>
              All product specifications, descriptions, and pricing are subject to change without notice. We strive to provide
              accurate information but cannot guarantee complete accuracy of all product details.
            </p>
          </div>
        </section>

        {/* Orders & Payment */}
        <section className="mb-10">
          <h2 className="mb-4 text-2xl sm:text-2xl">3. Orders &amp; Payment</h2>
          <div className="space-y-4">
            <p>
              All orders are subject to acceptance by S &amp; S Agencies. We reserve the right to refuse or cancel any order
              for any reason at any time.
            </p>
            <p>
              Payment terms will be communicated at the time of order confirmation. We accept various payment methods
              as agreed upon during the transaction process.
            </p>
            <p>
              Prices are quoted in Indian Rupees (INR) and are exclusive of applicable taxes, transportation,
              and installation charges unless otherwise specified.
            </p>
          </div>
        </section>

        {/* Delivery & Returns */}
        <section className="mb-10">
          <h2 className="mb-4 text-2xl sm:text-2xl">4. Delivery &amp; Returns</h2>
          <div className="space-y-4">
            <p>
              Delivery timelines and shipping costs will be communicated at the time of order confirmation.
              Delivery schedules are estimates and may vary based on location and product availability.
            </p>
            <p>
              Returns and exchanges are subject to our return policy, which will be provided with your purchase.
              Custom-made or specially ordered items may not be eligible for return.
            </p>
            <p>
              Customers are responsible for inspecting products upon delivery and reporting any damages or
              discrepancies within 48 hours of receipt.
            </p>
          </div>
        </section>

        {/* Limitation of Liability */}
        <section className="mb-10">
          <h2 className="mb-4 text-2xl sm:text-2xl">5. Limitation of Liability</h2>
          <div className="space-y-4">
            <p>
              While we strive to provide quality products and services, S &amp; S Agencies cannot guarantee specific
              agricultural outcomes or yields from the use of our products.
            </p>
            <p>
              Our liability is limited to the replacement or repair of defective products under warranty conditions.
              We are not liable for any indirect, incidental, or consequential damages.
            </p>
            <p>
              Customers are advised to use products according to provided instructions and seek professional
              agricultural advice when needed.
            </p>
          </div>
        </section>

        {/* Governing Law */}
        <section className="mb-10">
          <h2 className="mb-4 text-2xl sm:text-2xl">6. Governing Law</h2>
          <p>
            These terms and conditions are governed by and construed in accordance with the laws of India.
            Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the courts
            in Coimbatore, Tamil Nadu.
          </p>
        </section>

        {/* Contact Information */}
        <section className="mb-10 bg-leaf-pale rounded-lg p-6">
          <h2 className="mb-4 text-2xl sm:text-2xl">7. Contact Information</h2>
          <div>
            <p className="mb-2">
              For questions about these terms or our services, please contact us:
            </p>
            <div className="space-y-1">
              <p><strong>S &amp; S Agencies</strong></p>
              <p>No.5/19, New Thillai Nagar, 3rd Cross West</p>
              <p>Vadavalli, Coimbatore - 641 041</p>
              <p>Tamil Nadu, India</p>
              <p>Phone: +91 99433 77225</p>
              <p>Email: ssagenciescbe41@gmail.com</p>
            </div>
          </div>
        </section>

        {/* Last Updated */}
        <div className="text-center pt-6 border-t border-line">
          <p className="text-base text-muted">
            Last updated: January 2025
          </p>
        </div>
      </div>
    </>
  )
}

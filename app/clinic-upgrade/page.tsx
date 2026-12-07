export const metadata = {
  title: "48-Hour Clinic Booking & Trust Upgrade | UAC Info",
  description:
    "Mobile-first clinic website, direct WhatsApp appointment booking, and Google Business Profile optimization delivered in 48 hours by UAC Info.",
}

export default function ClinicUpgradePage() {
  return (
    <main className="grow pt-28 pb-16">
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="inline-block bg-primary-50 text-primary-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">
          UACINFO Digital Solutions • 48-Hour Turnaround
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-4">
          Turn Google Searches Into Direct Clinic Appointments in 48 Hours
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Stop losing patients to aggregator ads or free Google Sites links. We launch a fast, branded mobile
          booking site with 1-tap WhatsApp scheduling and optimize your Google Business Profile—for a flat
          one-time fee.
        </p>

        <div className="grid md:grid-cols-3 gap-4 mb-10">
          <div className="p-5 bg-white border border-gray-200 rounded-xl shadow-sm">
            <h2 className="font-bold text-gray-900 mb-1">1. Branded Mobile Site</h2>
            <p className="text-sm text-gray-600">
              Fast-loading clinic page featuring your doctors, treatments, timings, reviews, and Google Maps link.
            </p>
          </div>
          <div className="p-5 bg-white border border-gray-200 rounded-xl shadow-sm">
            <h2 className="font-bold text-gray-900 mb-1">2. WhatsApp Slot Booking</h2>
            <p className="text-sm text-gray-600">
              Patients pick a treatment and time slot and message your reception WhatsApp in 20 seconds—zero
              commission fees.
            </p>
          </div>
          <div className="p-5 bg-white border border-gray-200 rounded-xl shadow-sm">
            <h2 className="font-bold text-gray-900 mb-1">3. Google Profile Quick-Wins</h2>
            <p className="text-sm text-gray-600">
              Category, service list, and UTM booking-link fixes so Google Maps visitors convert directly.
            </p>
          </div>
        </div>

        <div className="p-6 md:p-8 bg-gray-50 border border-gray-200 rounded-2xl mb-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-1">Complete 48-Hour Upgrade — ₹8,000</h2>
              <p className="text-sm text-gray-600">
                50% advance (₹4,000) to start customization • 50% balance after your site goes live • No monthly
                retainer.
              </p>
            </div>
            <a
              href="mailto:ashish@uacinfo.com?subject=48-Hour%20Clinic%20Upgrade%20-%20Start%20Customization"
              className="btn text-white bg-primary-600 hover:bg-primary-700 shrink-0 text-center"
            >
              Book Your 48-Hour Slot
            </a>
          </div>
        </div>

        <div className="text-sm text-gray-600 space-y-2">
          <p>
            <strong>How it works:</strong> Reply to our email with your clinic photos, doctor bio, and WhatsApp
            reception number. We deliver your live preview for review within 24 hours and connect your domain +
            Google Business Profile within 48 hours.
          </p>
          <p>
            <strong>Contact:</strong>{" "}
            <a href="mailto:ashish@uacinfo.com" className="text-primary-600 underline">
              ashish@uacinfo.com
            </a>{" "}
            • UAC Info (uacinfo.com)
          </p>
        </div>
      </section>
    </main>
  )
}

import Link from "next/link"

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#030014]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <Link
          href="/"
          className="inline-flex items-center text-[rgb(var(--primary))] hover:underline mb-8"
        >
          ← Back to Home
        </Link>

        <h1 className="text-4xl md:text-5xl font-bold font-[var(--font-jakarta)] mb-8 text-gray-900 dark:text-white">
          Privacy Policy
        </h1>

        <div className="prose prose-lg dark:prose-invert max-w-none space-y-6 text-gray-700 dark:text-gray-300">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Last updated: November 30, 2025
          </p>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              1. Introduction
            </h2>
            <p>
              Welcome to TorrFusion ("we," "our," or "us"). We are committed to
              protecting your privacy and ensuring the security of your personal
              information. This Privacy Policy explains how we collect, use, and
              safeguard your data when you use our mobile application.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              2. Information We Collect
            </h2>
            <p>
              <strong>
                TorrFusion does not collect, store, or transmit any personal
                data.
              </strong>{" "}
              We believe in complete user privacy. The app operates entirely on
              your device without sending any information to our servers or
              third parties.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>We do not collect your search history</li>
              <li>We do not collect download information</li>
              <li>We do not track your browsing behavior</li>
              <li>We do not collect device identifiers</li>
              <li>We do not use analytics or tracking tools</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              3. Local Storage
            </h2>
            <p>
              All app settings, preferences, and download history are stored
              locally on your device. This data never leaves your device unless
              you explicitly choose to export or share it.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              4. Third-Party Services
            </h2>
            <p>
              TorrFusion searches public torrent indexing sites on your behalf.
              When you perform a search, your device directly connects to these
              third-party sites. We recommend reviewing the privacy policies of
              these sites if you have concerns about data collection.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              5. Data Security
            </h2>
            <p>
              Since we don't collect any data, there is no risk of your personal
              information being compromised through our services. All data
              remains on your device and under your control.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              6. Children's Privacy
            </h2>
            <p>
              TorrFusion is not intended for users under the age of 18. We do
              not knowingly collect information from children.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              7. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. We will
              notify you of any changes by posting the new Privacy Policy on
              this page and updating the "Last updated" date.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              8. Contact Us
            </h2>
            <p>
              If you have any questions about this Privacy Policy, please
              contact us at:{" "}
              <a
                href="mailto:privacy@torrfusion.com"
                className="text-[rgb(var(--primary))] hover:underline"
              >
                privacy@torrfusion.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

import Link from "next/link"

export default function TermsOfService() {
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
          Terms of Service
        </h1>

        <div className="prose prose-lg dark:prose-invert max-w-none space-y-6 text-gray-700 dark:text-gray-300">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Last updated: November 30, 2025
          </p>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing and using TorrFusion, you accept and agree to be
              bound by the terms and provisions of this agreement. If you do not
              agree to these Terms of Service, please do not use the app.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              2. Description of Service
            </h2>
            <p>
              TorrFusion is a torrent search engine and download manager that
              aggregates results from multiple public torrent indexing sites.
              The app is provided free of charge and is open source.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              3. User Responsibilities
            </h2>
            <p>You agree to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Use TorrFusion only for legal purposes</li>
              <li>Comply with all applicable copyright laws</li>
              <li>
                Not download or distribute copyrighted material without proper
                authorization
              </li>
              <li>
                Respect the terms of service of the torrent indexing sites you
                access through our app
              </li>
              <li>Not use the app for any malicious or harmful activities</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              4. Copyright and Legal Content
            </h2>
            <p>
              <strong>
                TorrFusion does not host, store, or distribute any content.
              </strong>{" "}
              We are a search aggregator that indexes publicly available torrent
              files. Users are solely responsible for ensuring that their use of
              torrents complies with applicable copyright laws in their
              jurisdiction.
            </p>
            <p>
              We strongly discourage the use of our app for downloading
              copyrighted material without permission. TorrFusion is designed
              for legal use cases such as downloading open-source software,
              public domain content, and content explicitly authorized for
              distribution via torrents.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              5. Disclaimer of Warranties
            </h2>
            <p>
              TorrFusion is provided "as is" without any warranties, express or
              implied. We do not guarantee that:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>The app will be uninterrupted or error-free</li>
              <li>Search results will be accurate or up-to-date</li>
              <li>Downloaded content will be safe or virus-free</li>
              <li>Third-party torrent sites will remain accessible</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              6. Limitation of Liability
            </h2>
            <p>
              To the fullest extent permitted by law, TorrFusion and its
              developers shall not be liable for any indirect, incidental,
              special, consequential, or punitive damages resulting from your
              use of the app.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              7. Indemnification
            </h2>
            <p>
              You agree to indemnify and hold harmless TorrFusion, its
              developers, and affiliates from any claims, damages, or expenses
              arising from your use of the app or violation of these terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              8. Modifications to Service
            </h2>
            <p>
              We reserve the right to modify or discontinue TorrFusion at any
              time without notice. We shall not be liable to you or any third
              party for any modification, suspension, or discontinuance of the
              service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              9. Changes to Terms
            </h2>
            <p>
              We may update these Terms of Service from time to time. Continued
              use of TorrFusion after changes constitutes acceptance of the
              modified terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              10. Contact Information
            </h2>
            <p>
              For questions about these Terms of Service, contact us at:{" "}
              <a
                href="mailto:legal@torrfusion.com"
                className="text-[rgb(var(--primary))] hover:underline"
              >
                legal@torrfusion.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

import Link from "next/link"

export default function DMCA() {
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
          DMCA Policy
        </h1>

        <div className="prose prose-lg dark:prose-invert max-w-none space-y-6 text-gray-700 dark:text-gray-300">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Last updated: November 30, 2025
          </p>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              1. Important Notice
            </h2>
            <p>
              <strong>
                TorrFusion does not host, store, or distribute any content.
              </strong>{" "}
              We are a search aggregator that indexes publicly available torrent
              files from third-party sites. TorrFusion does not have control
              over the content indexed by these third-party sites.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              2. No Hosted Content
            </h2>
            <p>
              All torrent files, magnet links, and content accessed through
              TorrFusion are hosted on independent third-party torrent indexing
              sites. We merely aggregate search results from these public
              sources. We do not:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Host any torrent files or content</li>
              <li>Store any torrent metadata on our servers</li>
              <li>Facilitate the actual file transfers</li>
              <li>Have control over what content appears in search results</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              3. Copyright Compliance
            </h2>
            <p>
              TorrFusion respects intellectual property rights and expects our
              users to do the same. We encourage users to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Only download content they have the legal right to access</li>
              <li>Respect copyright laws in their jurisdiction</li>
              <li>
                Use the app for legal purposes only (open-source software,
                public domain content, etc.)
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              4. DMCA Takedown Requests
            </h2>
            <p>
              While we do not host any content, if you believe that content
              appearing in TorrFusion search results infringes your copyright,
              you should:
            </p>
            <ol className="list-decimal pl-6 space-y-2">
              <li>
                <strong>Contact the source website directly:</strong> The
                content is hosted on third-party torrent indexing sites, not by
                TorrFusion. Each source site has its own DMCA process.
              </li>
              <li>
                <strong>Identify the source:</strong> TorrFusion displays which
                site each result comes from. Direct your takedown request to
                that specific site.
              </li>
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              5. Contact Information
            </h2>
            <p>
              If you have questions about our DMCA policy or believe there is an
              issue that requires our attention, you may contact us at:
            </p>
            <p className="font-semibold mt-4">
              Email:{" "}
              <a
                href="mailto:dmca@torrfusion.com"
                className="text-[rgb(var(--primary))] hover:underline"
              >
                dmca@torrfusion.com
              </a>
            </p>
            <p className="mt-4">
              Please note that we can only address issues directly related to
              our app's functionality. For content removal requests, you must
              contact the original hosting site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              6. Counter-Notifications
            </h2>
            <p>
              As we do not process DMCA takedown notices for content (since we
              don't host any), counter-notifications should be sent directly to
              the third-party site that removed the content.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              7. Repeat Infringer Policy
            </h2>
            <p>
              TorrFusion does not track user activity or downloads. However, we
              strongly encourage users to respect copyright laws and use the app
              responsibly.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

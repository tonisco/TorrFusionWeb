import Link from "next/link"
import { Github, Twitter, Instagram } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#020011] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link
              href="/"
              className="text-2xl font-bold font-[var(--font-jakarta)] text-gradient mb-4 block"
            >
              TorrFusion
            </Link>
            <p className="text-gray-600 dark:text-gray-400 max-w-sm">
              The ultimate torrent search engine and downloader for mobile
              devices. Open source, privacy-focused, and lightning fast.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-4">
              Product
            </h4>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li>
                <Link
                  href="#download"
                  className="hover:text-[rgb(var(--primary))] transition-colors"
                >
                  Download
                </Link>
              </li>
              <li>
                <Link
                  href="#features"
                  className="hover:text-[rgb(var(--primary))] transition-colors"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="#screenshots"
                  className="hover:text-[rgb(var(--primary))] transition-colors"
                >
                  Screenshots
                </Link>
              </li>
              <li>
                <Link
                  href="#faq"
                  className="hover:text-[rgb(var(--primary))] transition-colors"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-4">
              Legal
            </h4>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-[rgb(var(--primary))] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-service"
                  className="hover:text-[rgb(var(--primary))] transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/dmca"
                  className="hover:text-[rgb(var(--primary))] transition-colors"
                >
                  DMCA
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 dark:text-gray-500 text-sm">
            © 2025 TorrFusion. All rights reserved.
          </p>
          <div className="flex space-x-6 text-gray-500 dark:text-gray-400">
            <Link
              href="#"
              className="hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <Github className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              className="hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              className="hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function Footer() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-10">
    <footer className="w-full bg-gray-900 text-gray-300 py-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Brand section */}
          <div>
            <h2 className="text-white text-lg font-semibold mb-4">Bookie-Blog</h2>
            <p className="text-sm text-gray-400">
              Building high-performance web applications using modern web ecosystems.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Navigation</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="hover:text-white transition-colors">Home</a>
              </li>
              <li>
                <a href="/about" className="hover:text-white transition-colors">Blog</a>
              </li>
              <li>
                <a href="/project" className="hover:text-white transition-colors">Project</a>
              </li>
            </ul>
          </div>

          {/* Legal / Social Links */}
          <div>
            <h3 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
              </li>
              <li>
                <a href="/terms" className="hover:text-white transition-colors">Terms of Service</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright block */}
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
          <p>&copy; 2026 My Company. All rights reserved.</p>
        </div>
      </div>
    </footer>
    </div>
    )
}
import "./globals.css"

export const metadata = {
  title: "Bookie Blog",
  description: "A blog about web development and tech.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">
        <nav className="max-w-2xl mx-auto px-4 py-5 flex items-center justify-between w-full">
          {/* Left: logo + links */}
          <div className="flex items-center gap-6">
            <a href="/" className="font-bold text-base">Bookie-Blog</a>
            <a href="/blog" className="text-sm text-gray-400 hover:text-black transition-colors">Blog</a>
            <a href="/news" className="text-sm text-gray-400 hover:text-black transition-colors">News</a>
            <a href="/project" className="text-sm text-gray-400 hover:text-black transition-colors">Projects</a>
            <a href="/game" className="text-sm text-gray-400 hover:text-black transition-colors">Game</a>
          </div>

          {/* Right: CTA button */}
          <a
            href="/contact"
            className="bg-black text-white text-sm px-4 py-2 rounded-full font-medium hover:bg-gray-800 transition-colors"
          >
            Contact
          </a>
        </nav>
        {children}
      </body>
    </html>
  );
}
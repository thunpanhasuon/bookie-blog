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
    <html
      lang="en"
    >
      <body className="min-h-full flex flex-col">
        <nav className="max-w-2xl mx-auto px-4 py-6 flex gap-6">
          <a href="/" className="font-bold text-lg">Bookie-Blog</a>
          <a href="/blog" className="text-gray-400 hover:text-black">Blog</a>
          <a href="/news" className="text-gray-400 hover:text-black">News</a>
          <a href="/project" className="text-gray-400 hover:text-black">Projects</a>
          <a href="/contact" className="text-gray-400 hover:text-black">Contact</a>
        </nav>
        {children}
        </body>
    </html>
  );
}

import "./globals.css"
import Header from "./components/Header";
import Footer from "./components/Footer";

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
        <Header />  
        {children}
      </body>
    </html>
  );
}
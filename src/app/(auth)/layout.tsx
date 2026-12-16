import "../../app/globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="">
      <body className="flex min-h-full bg-forest text-cream antialiased">
        {children}
      </body>
    </html>
  );
}

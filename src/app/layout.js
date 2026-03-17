// src/app/layout.js
import "./globals.css";
import Sidebar from "@/components/Sidebar";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <Sidebar />
        {/* pt-16 on mobile for top bar, lg:pt-0 back to normal */}
        <main className="lg:ml-64 p-6 sm:p-8 lg:p-10 min-h-screen pt-16 lg:pt-10">
          {children}
        </main>
      </body>
    </html>
  );
}

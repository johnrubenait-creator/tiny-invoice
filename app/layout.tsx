import "./globals.css";
import Navbar from "../components/Navbar";
import { ProProvider } from "../context/ProContext";

export const metadata = {
  title: "Tiny Invoice",
  description: "Generate beautiful invoices instantly",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <ProProvider>
          <Navbar />
          <main className="min-h-screen p-6">{children}</main>
        </ProProvider>
      </body>
    </html>
  );
}

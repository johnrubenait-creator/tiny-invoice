"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const links = [
    { name: "Invoice", href: "/invoice" },
    { name: "Settings", href: "/settings" },
  ];

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-4xl mx-auto flex justify-between items-center p-4">
        <div className="text-xl font-bold text-indigo-600">Tiny Invoice</div>
        <div className="flex space-x-4">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`px-3 py-2 rounded-lg ${
                pathname === link.href ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

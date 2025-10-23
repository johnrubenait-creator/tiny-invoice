// app/page.tsx
"use client"; // optional if you use hooks

export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold">Welcome to Tiny Invoice</h1>
      <p className="text-gray-600">
        Go to <a href="/invoice">Invoice Generator</a> to create an invoice.
      </p>
    </div>
  );
}

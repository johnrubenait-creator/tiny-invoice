"use client";
import { useState } from "react";
import InvoiceForm from "./InvoiceForm";
import InvoicePreview from "./InvoicePreview";

export default function InvoicePage() {
  const [data, setData] = useState<any>(null);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold">Tiny Invoice</h1>
      <p className="text-gray-600">Generate and download professional invoices instantly.</p>
      <InvoiceForm onSubmit={setData} />
      {data && <InvoicePreview data={data} />}
    </div>
  );
}

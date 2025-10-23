"use client";
import { useEffect, useState } from "react";
import { generatePdf } from "./generatePdf";
import { usePro } from "../../context/ProContext";
import ProButton from "../../components/ProButton";

export default function InvoicePreview({ data }: { data: any }) {
  const [businessInfo, setBusinessInfo] = useState<any>(null);
  const { isPro } = usePro();

  useEffect(() => {
    const saved = localStorage.getItem("businessInfo");
    if (saved) setBusinessInfo(JSON.parse(saved));
  }, []);

  const handleDownload = async () => {
    const pdf = await generatePdf({ ...data, businessInfo });
    const url = URL.createObjectURL(pdf);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Invoice-${data.client}.pdf`;
    a.click();
  };

  const handleEmail = () => {
    if (!isPro) return alert("Email invoices are a Pro feature. Unlock Pro to use this.");
    alert(`Email sent to ${data.client}!`);
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow space-y-4">
      <div>
        {businessInfo && (
          <div className="mb-2">
            {businessInfo.logo && <img src={businessInfo.logo} className="h-12" />}
            <p className="font-bold">{businessInfo.name}</p>
            <p>{businessInfo.address}</p>
            <p>{businessInfo.email}</p>
            <p>{businessInfo.phone}</p>
          </div>
        )}
        <h2 className="text-xl font-semibold">{data.project}</h2>
        <p className="text-gray-600">Client: {data.client}</p>
        <p className="text-gray-600">Amount: ${data.amount}</p>
        <p className="text-gray-600">Due: {data.dueDate}</p>
      </div>

      <div className="flex space-x-4">
        <button
          onClick={handleDownload}
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700"
        >
          Download PDF
        </button>
        <button
          onClick={handleEmail}
          className={`px-4 py-2 rounded-lg text-white ${
            isPro ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          Email Invoice
        </button>
      </div>

      {!isPro && (
        <div className="mt-4">
          <ProButton />
        </div>
      )}
    </div>
  );
}

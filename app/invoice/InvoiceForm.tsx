"use client";
import { useState } from "react";

export default function InvoiceForm({ onSubmit }: { onSubmit: (data: any) => void }) {
  const [form, setForm] = useState({
    client: "",
    project: "",
    amount: "",
    dueDate: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
      className="grid gap-4 bg-white p-6 rounded-2xl shadow"
    >
      <input name="client" placeholder="Client Name" className="input" onChange={handleChange} />
      <input name="project" placeholder="Project Name" className="input" onChange={handleChange} />
      <input name="amount" placeholder="Amount ($)" className="input" onChange={handleChange} />
      <input name="dueDate" type="date" className="input" onChange={handleChange} />
      <button type="submit" className="bg-indigo-600 text-white rounded-lg p-2 hover:bg-indigo-700">
        Generate Invoice
      </button>
    </form>
  );
}

"use client";
import { useState, useEffect } from "react";

interface BusinessInfo {
  name: string;
  address: string;
  email: string;
  phone: string;
  logo?: string;
}

export default function BusinessForm() {
  const [info, setInfo] = useState<BusinessInfo>({
    name: "",
    address: "",
    email: "",
    phone: "",
    logo: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem("businessInfo");
    if (saved) setInfo(JSON.parse(saved));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInfo({ ...info, [e.target.name]: e.target.value });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setInfo({ ...info, logo: reader.result as string });
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    localStorage.setItem("businessInfo", JSON.stringify(info));
    alert("Business info saved!");
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded-2xl shadow space-y-4">
      <h2 className="text-2xl font-bold">My Business Info</h2>
      <input name="name" placeholder="Business Name" className="input" value={info.name} onChange={handleChange} />
      <input name="address" placeholder="Address" className="input" value={info.address} onChange={handleChange} />
      <input name="email" placeholder="Email" className="input" value={info.email} onChange={handleChange} />
      <input name="phone" placeholder="Phone" className="input" value={info.phone} onChange={handleChange} />
      <input type="file" accept="image/*" onChange={handleLogoUpload} />
      {info.logo && <img src={info.logo} alt="Logo Preview" className="h-16 mt-2" />}
      <button onClick={handleSave} className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
        Save
      </button>
    </div>
  );
}

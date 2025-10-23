"use client";
import { usePro } from "../context/ProContext";

export default function ProButton() {
  const { isPro } = usePro();

  const handleBuy = () => {
    window.open("https://buy.lemonsqueezy.com/YOUR_PRODUCT_ID", "_blank");
  };

  if (isPro) return <p className="text-green-600 font-bold">You are a Pro user!</p>;

  return (
    <button
      onClick={handleBuy}
      className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600"
    >
      Unlock Pro Features
    </button>
  );
}

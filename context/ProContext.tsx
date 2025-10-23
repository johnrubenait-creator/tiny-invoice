"use client";
import { createContext, useContext, useEffect, useState } from "react";

interface ProContextType {
  isPro: boolean;
  setPro: (value: boolean) => void;
}

const ProContext = createContext<ProContextType>({
  isPro: false,
  setPro: () => {},
});

export const ProProvider = ({ children }: { children: React.ReactNode }) => {
  const [isPro, setIsPro] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("isPro");
    if (saved === "true") setIsPro(true);
  }, []);

  const setPro = (value: boolean) => {
    localStorage.setItem("isPro", value ? "true" : "false");
    setIsPro(value);
  };

  return <ProContext.Provider value={{ isPro, setPro }}>{children}</ProContext.Provider>;
};

export const usePro = () => useContext(ProContext);

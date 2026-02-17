"use client";

import { useEffect } from "react";
import "../i18n/config";
import i18n from "@/i18n/config";
import { useStore } from "@/store/useStore";
import { ToastProvider } from "@/lib/toast";

function syncDocDirection() {
  if (typeof document === "undefined") return;
  const lng = i18n.language;
  document.documentElement.lang = lng;
  document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";
}

export function Providers({ children }: { children: React.ReactNode }) {
  const { setToken, setUser } = useStore();

  useEffect(() => {
    syncDocDirection();
    i18n.on("languageChanged", syncDocDirection);
    return () => i18n.off("languageChanged", syncDocDirection);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const savedToken = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
  }, [setToken, setUser]);

  return (
    <ToastProvider>
      {children}
    </ToastProvider>
  );
}

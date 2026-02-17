"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { login, register } from "@/services/api";
import { useStore } from "@/store/useStore";
import { SUPPORTED_LANGUAGES } from "@/i18n/config";

export default function ProfilePage() {
  const { t, i18n } = useTranslation();
  const { user, token, setUser, setToken, logout } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    if (typeof window !== "undefined") {
      document.documentElement.lang = lng;
      document.documentElement.dir =
        lng === "ar" ? "rtl" : "ltr";
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const fn = isLogin ? login : register;
      const data = await fn({ email, password });
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
    } catch (err: unknown) {
      setError(
        (err as { response?: { data?: { error?: string } } })?.response?.data
          ?.error || t("common.error")
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  return (
    <div className="page-container mx-auto max-w-md space-y-8">
      <header className="page-header">
        <h1 className="text-3xl font-bold text-slate-50 sm:text-4xl">
          {t("profile.title")}
        </h1>
      </header>

      <section className="rounded-2xl border border-slate-700/90 bg-[#141820] p-6 shadow-xl">
        <h2 className="mb-4 flex items-center gap-2 font-semibold text-slate-50">
          <span aria-hidden>🌐</span>
          {t("profile.language")}
        </h2>
        <select
          value={i18n.language}
          onChange={(e) => changeLanguage(e.target.value)}
          className="w-full rounded-xl border border-slate-600 bg-slate-800/90 px-4 py-3 text-slate-50 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/30"
        >
          {SUPPORTED_LANGUAGES.map(({ code, name }) => (
            <option key={code} value={code}>
              {name}
            </option>
          ))}
        </select>
      </section>

      {user ? (
        <div className="space-y-4">
          <section className="rounded-2xl border border-slate-700/90 bg-[#141820] p-6 shadow-xl">
            <div className="space-y-3">
              <p className="flex items-center gap-2 text-sm text-slate-300">
                <span aria-hidden>✉️</span> {user.email}
              </p>
              <p className="flex items-center gap-2 text-sm text-slate-300">
                <span aria-hidden>⭐</span> {t("profile.points")}: {user.points}
              </p>
              <p className="flex items-center gap-2 text-sm text-slate-300">
                <span aria-hidden>👑</span> {t("profile.premium")}: {user.premium ? "✓" : "—"}
              </p>
            </div>
          </section>
          <button
            onClick={handleLogout}
            className="w-full rounded-xl border border-slate-600 py-3 font-medium text-slate-200 transition hover:bg-slate-800/90 hover:border-slate-500"
          >
            {t("nav.logout")}
          </button>
        </div>
      ) : (
        <section className="rounded-2xl border border-slate-700/90 bg-[#141820] p-6 shadow-xl">
          <h2 className="mb-6 font-semibold text-slate-50">
            {isLogin ? t("profile.login") : t("profile.register")}
          </h2>
          <form onSubmit={handleAuth} className="space-y-5">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-300">
                {t("profile.email")}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-xl border border-slate-600 bg-slate-800/90 px-4 py-3 text-slate-50 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/30"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-300">
                {t("profile.password")}
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-xl border border-slate-600 bg-slate-800/90 px-4 py-3 text-slate-50 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/30"
              />
            </div>
            {error && (
              <p className="flex items-center gap-2 text-sm text-red-400">
                <span aria-hidden>⚠</span> {error}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-teal-600 py-3.5 font-semibold text-white shadow-lg hover:bg-teal-500 focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:opacity-60"
            >
              {loading ? t("common.loading") : isLogin ? t("profile.login") : t("profile.register")}
            </button>
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="w-full text-sm font-medium text-slate-400 hover:text-slate-200"
            >
              {isLogin ? t("profile.register") : t("profile.login")}
            </button>
          </form>
        </section>
      )}
    </div>
  );
}

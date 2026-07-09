"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const { login, logout } = useAuth();
  const router = useRouter();

  const [mod, setMod] = useState("user"); // "user" | "admin"
  const [kullaniciAdi, setKullaniciAdi] = useState("");
  const [sifre, setSifre] = useState("");
  const [error, setError] = useState("");

  const isAdminMod = mod === "admin";

  function switchMod(next) {
    setMod(next);
    setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!kullaniciAdi.trim() || !sifre) {
      setError("Lütfen kullanıcı adı ve şifre girin.");
      return;
    }

    const res = login(kullaniciAdi, sifre);
    if (!res.ok) {
      setError(res.error);
      return;
    }

    if (isAdminMod) {
      if (res.rol !== "admin") {
        // Admin sekmesinden giren admin değilse oturumu geri al
        logout();
        setError("Bu hesap yönetici değil.");
        return;
      }
      router.push("/admin");
    } else {
      router.push("/");
    }
  }

  return (
    <div className="auth-wrap">
      <div className={`card ${isAdminMod ? "admin-theme" : ""}`}>
        <div className="auth-tabs">
          <button
            type="button"
            className={`auth-tab ${!isAdminMod ? "active" : ""}`}
            onClick={() => switchMod("user")}
          >
            👤 Kullanıcı Girişi
          </button>
          <button
            type="button"
            className={`auth-tab ${isAdminMod ? "active" : ""}`}
            onClick={() => switchMod("admin")}
          >
            🛡️ Admin Girişi
          </button>
        </div>

        <h1 className="auth-title">
          {isAdminMod ? "Yönetici Girişi" : "Giriş Yap"}
        </h1>
        <p className="auth-sub">
          {isAdminMod
            ? "Yönetim paneline erişmek için yönetici hesabınızla giriş yapın."
            : "Hesabınıza giriş yaparak devam edin."}
        </p>

        {error && <div className="form-error">{error}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="kullaniciAdi">Kullanıcı Adı</label>
            <input
              id="kullaniciAdi"
              className="input"
              value={kullaniciAdi}
              onChange={(e) => setKullaniciAdi(e.target.value)}
              autoComplete="username"
            />
          </div>

          <div className="field">
            <label htmlFor="sifre">Şifre</label>
            <input
              id="sifre"
              type="password"
              className="input"
              value={sifre}
              onChange={(e) => setSifre(e.target.value)}
              autoComplete="current-password"
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            {isAdminMod ? "Yönetici Olarak Giriş Yap" : "Giriş Yap"}
          </button>
        </form>

        {!isAdminMod ? (
          <p className="auth-alt">
            Hesabınız yok mu? <Link href="/register">Kayıt Ol</Link>
          </p>
        ) : (
          <p className="auth-alt admin-hint">
            Yalnızca yetkili yöneticiler giriş yapabilir.
          </p>
        )}
      </div>
    </div>
  );
}

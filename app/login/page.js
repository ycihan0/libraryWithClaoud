"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();

  const [kullaniciAdi, setKullaniciAdi] = useState("");
  const [sifre, setSifre] = useState("");
  const [error, setError] = useState("");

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
    router.push("/");
  }

  return (
    <div className="auth-wrap">
      <div className="card">
        <h1 className="auth-title">Giriş Yap</h1>
        <p className="auth-sub">Hesabınıza giriş yaparak devam edin.</p>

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
            Giriş Yap
          </button>
        </form>

        <p className="auth-alt">
          Hesabınız yok mu? <Link href="/register">Kayıt Ol</Link>
        </p>
      </div>
    </div>
  );
}

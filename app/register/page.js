"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();

  const [form, setForm] = useState({
    ad: "",
    soyad: "",
    tc: "",
    kullaniciAdi: "",
    sifre: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const res = register(form);
    if (!res.ok) {
      setError(res.error);
      return;
    }

    setSuccess("Kayıt başarılı! Giriş sayfasına yönlendiriliyorsunuz…");
    setTimeout(() => router.push("/login"), 1200);
  }

  return (
    <div className="auth-wrap">
      <div className="card">
        <h1 className="auth-title">Kayıt Ol</h1>
        <p className="auth-sub">Yeni bir hesap oluşturun.</p>

        {error && <div className="form-error">{error}</div>}
        {success && <div className="form-success">{success}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="row-2">
            <div className="field">
              <label htmlFor="ad">Ad</label>
              <input id="ad" className="input" value={form.ad} onChange={update("ad")} />
            </div>
            <div className="field">
              <label htmlFor="soyad">Soyad</label>
              <input
                id="soyad"
                className="input"
                value={form.soyad}
                onChange={update("soyad")}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="tc">TC Kimlik No</label>
            <input
              id="tc"
              className="input"
              inputMode="numeric"
              maxLength={11}
              placeholder="11 haneli"
              value={form.tc}
              onChange={update("tc")}
            />
          </div>

          <div className="field">
            <label htmlFor="kullaniciAdi">Kullanıcı Adı</label>
            <input
              id="kullaniciAdi"
              className="input"
              value={form.kullaniciAdi}
              onChange={update("kullaniciAdi")}
              autoComplete="username"
            />
          </div>

          <div className="field">
            <label htmlFor="sifre">Şifre</label>
            <input
              id="sifre"
              type="password"
              className="input"
              value={form.sifre}
              onChange={update("sifre")}
              autoComplete="new-password"
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            Kayıt Ol
          </button>
        </form>

        <p className="auth-alt">
          Zaten hesabınız var mı? <Link href="/login">Giriş Yap</Link>
        </p>
      </div>
    </div>
  );
}

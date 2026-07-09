"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

// Doğum yılı seçenekleri: bu yıldan 100 yıl geriye.
const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 100 }, (_, i) => CURRENT_YEAR - i);

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();

  const [form, setForm] = useState({
    ad: "",
    soyad: "",
    tc: "",
    dogumYili: "",
    kullaniciAdi: "",
    sifre: "",
  });
  const [sozlesmeKabul, setSozlesmeKabul] = useState(false);
  const [showSozlesme, setShowSozlesme] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!sozlesmeKabul) {
      setError("Devam etmek için kullanıcı sözleşmesini kabul etmelisiniz.");
      return;
    }

    const res = register({ ...form, sozlesmeKabul });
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
            <label htmlFor="dogumYili">Doğum Yılı</label>
            <select
              id="dogumYili"
              className="input"
              value={form.dogumYili}
              onChange={update("dogumYili")}
            >
              <option value="">Yıl seçin</option>
              {YEARS.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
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

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={sozlesmeKabul}
              onChange={(e) => setSozlesmeKabul(e.target.checked)}
            />
            <span>
              <button
                type="button"
                className="link-btn"
                onClick={() => setShowSozlesme(true)}
              >
                Kullanıcı Sözleşmesi
              </button>
              ’ni okudum ve kabul ediyorum.
            </span>
          </label>

          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={!sozlesmeKabul}
          >
            Kayıt Ol
          </button>
        </form>

        <p className="auth-alt">
          Zaten hesabınız var mı? <Link href="/login">Giriş Yap</Link>
        </p>
      </div>

      {showSozlesme && (
        <SozlesmeModal
          onClose={() => setShowSozlesme(false)}
          onAccept={() => {
            setSozlesmeKabul(true);
            setShowSozlesme(false);
          }}
        />
      )}
    </div>
  );
}

function SozlesmeModal({ onClose, onAccept }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2>Kullanıcı Sözleşmesi</h2>
          <button className="modal-close" onClick={onClose} aria-label="Kapat">
            ×
          </button>
        </div>

        <div className="modal-body">
          <p>
            İşbu Kullanıcı Sözleşmesi, Kütüphane uygulamasını (“Uygulama”)
            kullanan üyeler (“Kullanıcı”) ile Uygulama arasındaki hak ve
            yükümlülükleri düzenler. Kayıt olarak aşağıdaki şartları kabul etmiş
            sayılırsınız.
          </p>
          <h3>1. Üyelik Koşulları</h3>
          <p>
            Kullanıcı, kayıt sırasında verdiği bilgilerin doğru ve güncel
            olduğunu kabul eder. Uygulamaya yalnızca 18 yaşını doldurmuş kişiler
            üye olabilir.
          </p>
          <h3>2. Kullanım Kuralları</h3>
          <p>
            Kullanıcı, ödünç aldığı kitapları belirlenen sürede iade etmekle
            yükümlüdür. Uygulama yalnızca kişisel ve eğitim amaçlı kullanım için
            sunulmaktadır.
          </p>
          <h3>3. Kişisel Veriler</h3>
          <p>
            Kayıt bilgileri yalnızca üyelik işlemleri için kullanılır ve bu demo
            uygulamada verileriniz tarayıcınızın yerel deposunda (localStorage)
            tutulur; üçüncü kişilerle paylaşılmaz.
          </p>
          <h3>4. Sorumluluk</h3>
          <p>
            Uygulama bir tanıtım/demo amaçlı geliştirilmiştir. Kullanıcı,
            hizmeti kendi sorumluluğunda kullandığını kabul eder.
          </p>
          <p>
            Bu sözleşmeyi kabul ederek yukarıdaki tüm maddeleri okuduğunuzu ve
            onayladığınızı beyan edersiniz.
          </p>
        </div>

        <div className="modal-foot">
          <button className="btn btn-outline" onClick={onClose}>
            Kapat
          </button>
          <button className="btn btn-primary" onClick={onAccept}>
            Okudum, Kabul Ediyorum
          </button>
        </div>
      </div>
    </div>
  );
}

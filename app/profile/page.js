"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import { getBorrowedBooks, returnBook } from "@/lib/storage";
import { useAuth } from "@/context/AuthContext";

function ProfileContent() {
  const { user, updateProfile } = useAuth();

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ ad: "", soyad: "", tc: "", kullaniciAdi: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [borrowed, setBorrowed] = useState([]);

  // Kullanıcı yüklendiğinde formu ve ödünç listesini doldur
  useEffect(() => {
    if (!user) return;
    setForm({
      ad: user.ad,
      soyad: user.soyad,
      tc: user.tc,
      kullaniciAdi: user.kullaniciAdi,
    });
    setBorrowed(getBorrowedBooks(user.id));
  }, [user]);

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  function handleSave(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!form.ad.trim() || !form.soyad.trim() || !form.kullaniciAdi.trim()) {
      setError("Ad, soyad ve kullanıcı adı boş olamaz.");
      return;
    }

    const res = updateProfile({
      ad: form.ad.trim(),
      soyad: form.soyad.trim(),
      tc: form.tc.trim(),
      kullaniciAdi: form.kullaniciAdi.trim(),
    });

    if (!res.ok) {
      setError(res.error);
      return;
    }
    setSuccess("Bilgiler kaydedildi.");
    setEditing(false);
  }

  function handleCancel() {
    setError("");
    setSuccess("");
    setForm({
      ad: user.ad,
      soyad: user.soyad,
      tc: user.tc,
      kullaniciAdi: user.kullaniciAdi,
    });
    setEditing(false);
  }

  function handleReturn(bookId) {
    returnBook(bookId);
    setBorrowed(getBorrowedBooks(user.id));
  }

  if (!user) return null;

  return (
    <div>
      <div className="page-head">
        <h1>Profilim</h1>
        <p>Bilgilerinizi düzenleyin ve ödünç aldığınız kitapları yönetin.</p>
      </div>

      <div className="profile-grid">
        {/* Sol: Kullanıcı bilgileri */}
        <div className="card">
          <h2 className="section-title">Kullanıcı Bilgileri</h2>

          {error && <div className="form-error">{error}</div>}
          {success && <div className="form-success">{success}</div>}

          {!editing ? (
            <>
              <div className="info-row">
                <span>Ad</span>
                <span>{user.ad}</span>
              </div>
              <div className="info-row">
                <span>Soyad</span>
                <span>{user.soyad}</span>
              </div>
              <div className="info-row">
                <span>TC Kimlik No</span>
                <span>{user.tc}</span>
              </div>
              <div className="info-row">
                <span>Kullanıcı Adı</span>
                <span>{user.kullaniciAdi}</span>
              </div>

              <div className="form-actions">
                <button className="btn btn-primary" onClick={() => setEditing(true)}>
                  Düzenle
                </button>
              </div>
            </>
          ) : (
            <form onSubmit={handleSave} noValidate>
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
              <div className="field">
                <label htmlFor="tc">TC Kimlik No</label>
                <input
                  id="tc"
                  className="input"
                  inputMode="numeric"
                  maxLength={11}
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
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  Kaydet
                </button>
                <button type="button" className="btn btn-outline" onClick={handleCancel}>
                  İptal
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Sağ: Ödünç alınan kitaplar */}
        <div className="card">
          <h2 className="section-title">
            Ödünç Aldığım Kitaplar ({borrowed.length})
          </h2>

          {borrowed.length === 0 ? (
            <div className="empty" style={{ padding: "30px 10px" }}>
              <div className="empty-icon">📚</div>
              <p>Henüz ödünç aldığınız kitap yok.</p>
            </div>
          ) : (
            borrowed.map((book) => (
              <div key={book.id} className="borrowed-item">
                {book.kapak ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="borrowed-cover" src={book.kapak} alt={book.ad} />
                ) : (
                  <div className="borrowed-cover" />
                )}
                <div className="borrowed-info">
                  <h4>{book.ad}</h4>
                  <p>{book.yazar}</p>
                </div>
                <button
                  className="btn btn-outline"
                  onClick={() => handleReturn(book.id)}
                >
                  İade Et
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileContent />
    </ProtectedRoute>
  );
}

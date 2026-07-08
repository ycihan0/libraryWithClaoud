"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import { getBookById, borrowBook, returnBook } from "@/lib/storage";
import { useAuth } from "@/context/AuthContext";

function BookDetailContent() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();

  const [book, setBook] = useState(undefined); // undefined: yükleniyor, null: bulunamadı
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setBook(getBookById(id));
  }, [id]);

  function handleBorrow() {
    borrowBook(book.id, user.id);
    setBook(getBookById(id));
  }

  function handleReturn() {
    returnBook(book.id);
    setBook(getBookById(id));
  }

  if (book === undefined) {
    return <div className="loading">Yükleniyor…</div>;
  }

  if (book === null) {
    return (
      <div className="empty">
        <div className="empty-icon">🔍</div>
        <p>Kitap bulunamadı.</p>
        <Link href="/" className="btn btn-primary" style={{ marginTop: 16 }}>
          Kitaplara Dön
        </Link>
      </div>
    );
  }

  const borrowedByMe = !book.available && book.oduncAlanKullaniciId === user.id;
  const borrowedByOther =
    !book.available && book.oduncAlanKullaniciId !== user.id;

  return (
    <div className="detail-wrap">
      <button className="back-link" onClick={() => router.back()}>
        ← Geri
      </button>

      <div className="detail-grid">
        {/* Sol: Kapak */}
        <div className="detail-cover-col">
          <div className="detail-cover">
            {book.kapak && !imgError ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={book.kapak}
                alt={`${book.ad} kapağı`}
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="detail-cover-fallback">📖</div>
            )}
          </div>

          <span
            className={`badge badge-lg ${
              book.available ? "badge-ok" : "badge-off"
            }`}
          >
            {book.available ? "Müsait" : "Ödünç Alındı"}
          </span>

          {book.available && (
            <button className="btn btn-primary btn-block" onClick={handleBorrow}>
              Ödünç Al
            </button>
          )}
          {borrowedByMe && (
            <button className="btn btn-outline btn-block" onClick={handleReturn}>
              İade Et
            </button>
          )}
          {borrowedByOther && (
            <button className="btn btn-primary btn-block" disabled>
              Şu An Müsait Değil
            </button>
          )}
        </div>

        {/* Sağ: Bilgiler */}
        <div className="detail-info-col">
          <h1 className="detail-title">{book.ad}</h1>
          <p className="detail-author">{book.yazar}</p>

          {book.ozet && <p className="detail-ozet">{book.ozet}</p>}

          <div className="detail-meta">
            <div className="meta-item">
              <span className="meta-label">Tür</span>
              <span className="meta-value">{book.tur}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Yayınevi</span>
              <span className="meta-value">{book.yayin}</span>
            </div>
            {book.yil && (
              <div className="meta-item">
                <span className="meta-label">Yayın Yılı</span>
                <span className="meta-value">{book.yil}</span>
              </div>
            )}
            {book.sayfa && (
              <div className="meta-item">
                <span className="meta-label">Sayfa</span>
                <span className="meta-value">{book.sayfa}</span>
              </div>
            )}
          </div>

          {book.aciklama && (
            <div className="detail-section">
              <h2 className="section-title">Açıklama</h2>
              <p className="detail-aciklama">{book.aciklama}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function BookDetailPage() {
  return (
    <ProtectedRoute>
      <BookDetailContent />
    </ProtectedRoute>
  );
}

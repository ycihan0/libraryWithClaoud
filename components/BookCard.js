"use client";

import { useState } from "react";
import Link from "next/link";

export default function BookCard({ book, onBorrow }) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="book-card">
      {/* Kapak ve bilgiler tıklanınca detay sayfasına gider */}
      <Link href={`/book/${book.id}`} className="book-link">
        <div className="book-cover">
          {book.kapak && !imgError ? (
            // Harici kapak linki — basit <img> kullanıyoruz
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={book.kapak}
              alt={`${book.ad} kapağı`}
              onError={() => setImgError(true)}
              loading="lazy"
            />
          ) : (
            <div className="book-cover-fallback">📖</div>
          )}

          <span className={`badge ${book.available ? "badge-ok" : "badge-off"}`}>
            {book.available ? "Müsait" : "Ödünç Alındı"}
          </span>
        </div>

        <div className="book-info">
          <h3 className="book-title">{book.ad}</h3>
          <p className="book-author">{book.yazar}</p>
          <p className="book-meta">
            {book.yayin} · <span className="book-genre">{book.tur}</span>
          </p>
        </div>
      </Link>

      <button
        className="btn btn-primary book-borrow"
        disabled={!book.available}
        onClick={() => onBorrow(book.id)}
      >
        {book.available ? "Ödünç Al" : "Müsait Değil"}
      </button>
    </article>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import SearchBar from "@/components/SearchBar";
import BookCard from "@/components/BookCard";
import { getBooks, borrowBook } from "@/lib/storage";
import { useAuth } from "@/context/AuthContext";

function HomeContent() {
  const { user } = useAuth();
  const [books, setBooks] = useState([]);
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [sort, setSort] = useState("ad");

  // İlk yüklemede kitapları localStorage'dan al (gerekirse seed'lenir)
  useEffect(() => {
    setBooks(getBooks());
  }, []);

  const genres = useMemo(
    () => [...new Set(books.map((b) => b.tur))].sort((a, b) => a.localeCompare(b, "tr")),
    [books]
  );

  const visibleBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books
      .filter((b) => {
        const matchesQuery =
          !q ||
          b.ad.toLowerCase().includes(q) ||
          b.yazar.toLowerCase().includes(q);
        const matchesGenre = !genre || b.tur === genre;
        return matchesQuery && matchesGenre;
      })
      .sort((a, b) => a[sort].localeCompare(b[sort], "tr"));
  }, [books, query, genre, sort]);

  function handleBorrow(bookId) {
    const updated = borrowBook(bookId, user.id);
    setBooks([...updated]);
  }

  return (
    <ProtectedRoute>
      <div className="page-head">
        <h1>Kitaplar</h1>
        <p>Aramak, filtrelemek ve ödünç almak için kitapları keşfedin.</p>
      </div>

      <SearchBar
        query={query}
        setQuery={setQuery}
        genre={genre}
        setGenre={setGenre}
        genres={genres}
        sort={sort}
        setSort={setSort}
      />

      {visibleBooks.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">🔍</div>
          <p>Sonuç bulunamadı.</p>
        </div>
      ) : (
        <div className="book-grid">
          {visibleBooks.map((book) => (
            <BookCard key={book.id} book={book} onBorrow={handleBorrow} />
          ))}
        </div>
      )}
    </ProtectedRoute>
  );
}

export default function HomePage() {
  return <HomeContent />;
}

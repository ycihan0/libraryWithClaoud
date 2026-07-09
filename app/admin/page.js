"use client";

import { useEffect, useState } from "react";
import AdminRoute from "@/components/AdminRoute";
import { getUsers, getBooks, updateUser, returnBook } from "@/lib/storage";

function AdminContent() {
  const [users, setUsers] = useState([]);
  const [books, setBooks] = useState([]);

  function refresh() {
    setUsers(getUsers());
    setBooks(getBooks());
  }

  useEffect(() => {
    refresh();
  }, []);

  function borrowedOf(userId) {
    return books.filter((b) => b.oduncAlanKullaniciId === userId);
  }

  function handleMakeAdmin(userId) {
    updateUser(userId, { rol: "admin" });
    refresh();
  }

  function handleReturn(bookId) {
    returnBook(bookId);
    refresh();
  }

  const toplamOdunc = books.filter((b) => !b.available).length;

  return (
    <div>
      <div className="page-head">
        <h1>Yönetim Paneli</h1>
        <p>Kullanıcıları ve ödünç alınan kitapları yönetin.</p>
      </div>

      <div className="admin-stats">
        <div className="stat-card">
          <span className="stat-num">{users.length}</span>
          <span className="stat-label">Kullanıcı</span>
        </div>
        <div className="stat-card">
          <span className="stat-num">{books.length}</span>
          <span className="stat-label">Kitap</span>
        </div>
        <div className="stat-card">
          <span className="stat-num">{toplamOdunc}</span>
          <span className="stat-label">Ödünçte</span>
        </div>
      </div>

      <div className="admin-users">
        {users.map((u) => {
          const borrowed = borrowedOf(u.id);
          const isAdmin = u.rol === "admin";
          return (
            <div key={u.id} className="admin-user-card card">
              <div className="admin-user-head">
                <div>
                  <h3 className="admin-user-name">
                    {u.ad} {u.soyad}
                    <span
                      className={`badge badge-inline ${
                        isAdmin ? "badge-admin" : "badge-user"
                      }`}
                    >
                      {isAdmin ? "Yönetici" : "Kullanıcı"}
                    </span>
                  </h3>
                  <p className="admin-user-meta">
                    @{u.kullaniciAdi}
                    {u.dogumYili ? ` · ${u.dogumYili}` : ""}
                  </p>
                </div>

                {!isAdmin && (
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => handleMakeAdmin(u.id)}
                  >
                    Admin Yap
                  </button>
                )}
              </div>

              <div className="admin-borrowed">
                <span className="admin-borrowed-title">
                  Ödünç Aldığı Kitaplar ({borrowed.length})
                </span>

                {borrowed.length === 0 ? (
                  <p className="admin-empty">Ödünç alınan kitap yok.</p>
                ) : (
                  borrowed.map((book) => (
                    <div key={book.id} className="borrowed-item">
                      {book.kapak ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          className="borrowed-cover"
                          src={book.kapak}
                          alt={book.ad}
                        />
                      ) : (
                        <div className="borrowed-cover" />
                      )}
                      <div className="borrowed-info">
                        <h4>{book.ad}</h4>
                        <p>{book.yazar}</p>
                      </div>
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => handleReturn(book.id)}
                      >
                        İade Et
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function AdminPage() {
  return (
    <AdminRoute>
      <AdminContent />
    </AdminRoute>
  );
}

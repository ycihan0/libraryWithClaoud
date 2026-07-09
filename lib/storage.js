// localStorage yardımcı fonksiyonları.
// Tüm okuma/yazma işlemleri buradan geçer; SSR sırasında (window yoksa) güvenli.
import { books as seedBooks } from "@/data/books";
import { hashPassword } from "@/lib/hash";

export const KEYS = {
  users: "library_users",
  books: "library_books",
  session: "library_session",
  theme: "library_theme",
};

function read(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function write(key, value) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

/* ---------------- Kullanıcılar ---------------- */

export function getUsers() {
  return read(KEYS.users, []);
}

export function saveUsers(users) {
  write(KEYS.users, users);
}

export function findUserByUsername(kullaniciAdi) {
  const uname = String(kullaniciAdi ?? "").trim().toLowerCase();
  return getUsers().find((u) => u.kullaniciAdi.toLowerCase() === uname) || null;
}

export function findUserById(id) {
  return getUsers().find((u) => u.id === id) || null;
}

export function addUser(user) {
  const users = getUsers();
  users.push(user);
  saveUsers(users);
  return user;
}

// Uygulama açılışında tek bir yönetici hesabı garanti eder.
// "admin" kullanıcı adı yoksa seed'ler (kullanıcı adı: admin, şifre: admin).
export function seedAdmin() {
  if (typeof window === "undefined") return;
  const users = getUsers();
  const varMi = users.some(
    (u) => String(u.kullaniciAdi).toLowerCase() === "admin"
  );
  if (varMi) return;
  users.push({
    id: 1,
    ad: "Admin",
    soyad: "Yönetici",
    tc: "",
    dogumYili: null,
    kullaniciAdi: "admin",
    sifreHash: hashPassword("admin"),
    rol: "admin",
  });
  saveUsers(users);
}

export function updateUser(id, patch) {
  const users = getUsers();
  const idx = users.findIndex((u) => u.id === id);
  if (idx === -1) return null;
  users[idx] = { ...users[idx], ...patch, id };
  saveUsers(users);
  return users[idx];
}

/* ---------------- Oturum ---------------- */

export function getSession() {
  return read(KEYS.session, null); // aktifKullaniciId veya null
}

export function setSession(userId) {
  write(KEYS.session, userId);
}

export function clearSession() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEYS.session);
}

/* ---------------- Kitaplar ---------------- */

// İlk açılışta boşsa mock veriyi seed'ler.
export function getBooks() {
  const existing = read(KEYS.books, null);
  if (existing === null) {
    write(KEYS.books, seedBooks);
    return seedBooks;
  }
  // Seed'e sonradan eklenen alanları (ozet, aciklama, yil, sayfa vb.) daha önce
  // seed'lenmiş kayıtlarda eksikse tamamla; ödünç durumu gibi dinamik alanları koru.
  return existing.map((b) => {
    const seed = seedBooks.find((s) => s.id === b.id);
    return seed ? { ...seed, ...b } : b;
  });
}

// Tek bir kitabı id ile getirir (detay sayfası için).
export function getBookById(id) {
  const numId = Number(id);
  return getBooks().find((b) => b.id === numId) || null;
}

export function saveBooks(books) {
  write(KEYS.books, books);
}

export function borrowBook(bookId, userId) {
  const books = getBooks();
  const idx = books.findIndex((b) => b.id === bookId);
  if (idx === -1 || !books[idx].available) return getBooks();
  books[idx] = { ...books[idx], available: false, oduncAlanKullaniciId: userId };
  saveBooks(books);
  return books;
}

export function returnBook(bookId) {
  const books = getBooks();
  const idx = books.findIndex((b) => b.id === bookId);
  if (idx === -1) return getBooks();
  books[idx] = { ...books[idx], available: true, oduncAlanKullaniciId: null };
  saveBooks(books);
  return books;
}

export function getBorrowedBooks(userId) {
  return getBooks().filter((b) => b.oduncAlanKullaniciId === userId);
}

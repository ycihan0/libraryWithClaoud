# 📚 Kütüphane Uygulaması (Library App)

Next.js (App Router) ile geliştirilen, **veritabanı kullanmayan**, tamamen tarayıcıda (localStorage) çalışan bir kütüphane yönetim uygulaması. Kullanıcılar kayıt olabilir, giriş yapabilir, kitap arayabilir, ödünç alabilir ve profillerini yönetebilir.

---

## 🎯 Proje Amacı

Local ortamda çalışan, gerçek bir veritabanına ihtiyaç duymadan tüm verileri tarayıcının `localStorage` alanında saklayan bir kütüphane demo uygulaması. Sayfa yenilendiğinde veya tarayıcı kapatılıp açıldığında kullanıcı bilgileri, oturum durumu ve ödünç alınan kitaplar kaybolmaz.

---

## 🛠️ Kullanılan Teknolojiler

| Teknoloji | Açıklama |
|-----------|----------|
| **Next.js (son sürüm)** | App Router mimarisi ile |
| **JavaScript** | TypeScript kullanılmıyor |
| **React (Hooks)** | Fonksiyonel bileşenler, `useState`, `useEffect`, Context API |
| **CSS Modules / Global CSS** | Sıfırdan yazılmış modern, responsive tasarım |
| **localStorage** | Veri kalıcılığı (DB yerine) |

---

## ✨ Özellikler

### 🔐 Kimlik Doğrulama (Authentication)
- [x] **Kayıt Ol (Register):** Ad, soyad, TC, kullanıcı adı, şifre
- [x] **Giriş Yap (Login):** Kullanıcı adı + şifre
- [x] **Çıkış (Logout):** Oturumu sonlandırma
- [x] **Şifre güvenliği:** Şifreler düz metin yerine basit bir **hash** ile saklanır
- [x] **TC Kimlik doğrulama:** 11 haneli olmalı ve geçerlilik algoritması ile kontrol edilir. Hatalı TC ile kayıt kabul edilmez.
- [x] **Route koruması (Protected Routes):** Giriş yapmadan arama ve profil sayfalarına erişilemez; otomatik olarak giriş sayfasına yönlendirilir.
- [x] **Oturum kalıcılığı:** Aktif oturum localStorage'da tutulur; yenilemede kaybolmaz.

### 🔍 Ana Sayfa / Arama
- [x] Kitap arama (ad ve yazara göre)
- [x] **Türe göre filtreleme**
- [x] Sonuçları **sıralama** (ada / yazara göre)
- [x] Kitap kartlarında **kapak görseli** (internet linki), ad, yazar, yayın, tür
- [x] **Müsaitlik durumu** (`available`) rozeti — Müsait / Ödünç Alındı
- [x] **Ödünç Al** butonu (kitap müsaitse)
- [x] "Sonuç bulunamadı" boş durum ekranı

### 👤 Profil Sayfası
- [x] Kullanıcı bilgilerini görüntüleme (ad, soyad, TC, kullanıcı adı)
- [x] **Bilgileri düzenleme ve kaydetme** (localStorage'a yazılır)
- [x] **Ödünç alınan kitaplar** listesi
- [x] Kitapları **iade etme** (İade Et → kitap tekrar müsait olur)

### 🎨 Arayüz / UX
- [x] Modern, şık ve **responsive** (mobil uyumlu) tasarım
- [x] **Header:** Sağ üst köşede "Profilim" (tıklayınca profile gider) ve "Çıkış" butonu
- [x] **Koyu Mod (Dark Mode)** düğmesi — tercih localStorage'da hatırlanır
- [x] Form doğrulama mesajları (hatalı giriş, boş alan, yanlış TC vb.)

---

## 📁 Klasör Yapısı

```
library-app/
├── app/
│   ├── layout.js                # Kök layout (Header, ThemeProvider, AuthProvider)
│   ├── page.js                  # Ana sayfa (arama) — korumalı
│   ├── globals.css              # Global stiller + tema değişkenleri (light/dark)
│   │
│   ├── login/
│   │   └── page.js              # Giriş sayfası
│   │
│   ├── register/
│   │   └── page.js              # Kayıt sayfası
│   │
│   └── profile/
│       └── page.js              # Profil sayfası — korumalı
│
├── components/
│   ├── Header.js                # Üst menü (Profilim, Çıkış, Koyu Mod butonu)
│   ├── BookCard.js              # Kitap kartı (kapak, bilgi, ödünç al butonu)
│   ├── SearchBar.js             # Arama + filtre + sıralama kontrolleri
│   ├── ProtectedRoute.js        # Giriş kontrolü / yönlendirme
│   └── ThemeToggle.js           # Koyu/açık mod anahtarı
│
├── context/
│   ├── AuthContext.js           # Oturum, kayıt, giriş, çıkış mantığı
│   └── ThemeContext.js          # Tema durumu (light/dark)
│
├── lib/
│   ├── storage.js               # localStorage yardımcı fonksiyonları
│   ├── hash.js                  # Basit şifre hash fonksiyonu
│   └── validateTC.js            # TC kimlik doğrulama algoritması
│
├── data/
│   └── books.js                 # Mock kitap verisi (örnek data)
│
├── package.json
└── Project.md
```

---

## 🗃️ Veri Modelleri

### 📖 Kitap (Book)

```js
{
  id: 1,
  ad: "Suç ve Ceza",
  yazar: "Fyodor Dostoyevski",
  yayin: "İletişim Yayınları",
  tur: "Roman",
  available: true,              // true = müsait, false = ödünç alındı
  kapak: "https://covers.openlibrary.org/b/id/8091016-L.jpg",
  oduncAlanKullaniciId: null    // kim ödünç aldı (null = kimse)
}
```

### 👤 Kullanıcı (User)

```js
{
  id: 1,
  ad: "Ayşe",
  soyad: "Yılmaz",
  tc: "10000000146",           // 11 hane, doğrulanmış
  kullaniciAdi: "ayse",
  sifreHash: "a1b2c3d4"        // hash'lenmiş şifre (düz metin saklanmaz)
}
```

### 🔑 Oturum (Session)

```js
{
  aktifKullaniciId: 1          // localStorage'da tutulur, giriş kontrolü için
}
```

---

## 💾 localStorage Anahtarları

| Anahtar | İçerik |
|---------|--------|
| `library_users` | Kayıtlı tüm kullanıcılar (dizi) |
| `library_books` | Kitap listesi + güncel müsaitlik durumları |
| `library_session` | Aktif oturumdaki kullanıcının id'si |
| `library_theme` | `"light"` veya `"dark"` |

> İlk açılışta `library_books` boşsa, `data/books.js` içindeki mock veri localStorage'a yazılır (seed).

---

## 📚 Örnek Kitap Verisi (Mock Data)

Uygulama açılışında aşağıdaki gibi ~10-12 örnek kitap yüklenir. Kapak görselleri internet linkleri (ör. Open Library covers) ile gösterilir:

```js
export const books = [
  { id: 1, ad: "Suç ve Ceza", yazar: "Dostoyevski", yayin: "İletişim", tur: "Roman", available: true,  kapak: "https://covers.openlibrary.org/b/id/8091016-L.jpg", oduncAlanKullaniciId: null },
  { id: 2, ad: "1984", yazar: "George Orwell", yayin: "Can", tur: "Distopya", available: true, kapak: "https://covers.openlibrary.org/b/id/7222246-L.jpg", oduncAlanKullaniciId: null },
  { id: 3, ad: "Sefiller", yazar: "Victor Hugo", yayin: "Türkiye İş Bankası", tur: "Roman", available: true, kapak: "https://covers.openlibrary.org/b/id/8231856-L.jpg", oduncAlanKullaniciId: null },
  // ... diğer kitaplar
];
```

---

## 🔒 TC Kimlik Doğrulama Kuralları

Kayıt sırasında TC numarası şu kontrollerden geçer:

1. Tam olarak **11 haneli** olmalı
2. Sadece rakamlardan oluşmalı
3. İlk hane **0 olamaz**
4. Standart TC algoritması: 1,3,5,7,9. hanelerin toplamının 7 katından, 2,4,6,8. hanelerin toplamı çıkarılıp mod 10 → 10. hane; ilk 10 hanenin toplamının mod 10'u → 11. hane

Geçersiz TC girildiğinde kayıt engellenir ve kullanıcıya hata mesajı gösterilir.

---

## 🔐 Şifre Hash'leme

Local demo projesi olduğu için hafif, bağımlılıksız bir hash fonksiyonu kullanılır (ör. karakter tabanlı basit bir algoritma). Şifre **asla düz metin olarak** saklanmaz.

> ⚠️ **Not:** Bu hash yalnızca demo amaçlıdır, gerçek üretim güvenliği sağlamaz. Gerçek bir projede `bcrypt` gibi güçlü bir algoritma + backend kullanılmalıdır.

---

## 🚀 Kurulum ve Çalıştırma

```bash
# 1. Bağımlılıkları yükle
npm install

# 2. Geliştirme sunucusunu başlat
npm run dev

# 3. Tarayıcıda aç
http://localhost:3000
```

İlk açılışta uygulama otomatik olarak `/login` sayfasına yönlendirir (oturum yoksa).

---

## 🧭 Kullanıcı Akışı

```
Kayıt Ol  →  Giriş Yap  →  Ana Sayfa (Ara / Filtrele / Sırala)
                              │
                              ├─→ Ödünç Al  →  Profildeki listeye eklenir
                              │
                              └─→ Profilim  →  Bilgileri düzenle / kaydet
                                              →  Ödünç kitapları gör / İade et
                                              →  Çıkış
```

---

## 🗺️ Geliştirme Yol Haritası (Öneri Sıra)

1. Proje kurulumu (`create-next-app`, App Router, JavaScript)
2. `globals.css` — tema değişkenleri, temel stiller, dark mode
3. `lib/` — storage, hash, validateTC yardımcıları
4. `data/books.js` — mock veri
5. `context/` — AuthContext ve ThemeContext
6. `login` ve `register` sayfaları + form doğrulama
7. `ProtectedRoute` + Header (Profilim, Çıkış, ThemeToggle)
8. Ana sayfa — SearchBar, filtre, sıralama, BookCard, ödünç al
9. Profil sayfası — bilgi düzenleme + ödünç liste + iade
10. Responsive düzenlemeler ve son rötuşlar

---

## 📌 Gelecekte Eklenebilecekler (Opsiyonel)

- İade tarihi / ödünç geçmişi takibi
- Kitap detay sayfası
- Yönetici (admin) paneli — kitap ekleme/silme
- Favorilere ekleme
- Gerçek backend + veritabanı entegrasyonu (JSON Server, SQLite, vb.)
- Sayfalama (pagination) veya sonsuz kaydırma

---

*Bu doküman projenin planlama ve dokümantasyon aşamasıdır. Kod uygulaması ayrı adımda geliştirilecektir.*

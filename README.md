# 📚 Kütüphane Uygulaması (libraryWithClaoud)

Modern, tamamen **istemci tarafında** çalışan bir kütüphane yönetim uygulaması. Kullanıcılar kayıt olup giriş yapabilir, kitapları arayıp ödünç alabilir/iade edebilir; yöneticiler ise özel bir panelden kullanıcıları ve ödünç alınan kitapları yönetebilir. Veriler bir veritabanı yerine tarayıcının **localStorage**'ında tutulur.

## 🚀 Canlı Demo

**[https://library-henna-three.vercel.app](https://library-henna-three.vercel.app)**

> İlk açılışta giriş sayfasına yönlendirilirsiniz. **Kayıt Ol** ile hesap oluşturabilir ya da hazır yönetici hesabıyla giriş yapabilirsiniz (aşağıya bakın).

---

## ✨ Özellikler

- 🔐 **Kayıt & Giriş** — kullanıcı adı + şifre (şifreler hash'lenerek saklanır)
- 🎂 **Yaş kontrolü** — kayıt sırasında doğum yılı seçimi; 18 yaşından küçükler kayıt olamaz
- 📄 **Kullanıcı sözleşmesi** — onaylanmadan kayıt tamamlanamaz
- 📖 **Kitap arama & filtreleme** — başlığa/yazara göre arama, türe göre filtre, sıralama
- 📕 **Kitap detay sayfası** — kapak, özet, açıklama ve künye bilgileri
- 🔄 **Ödünç al / iade et** — kitapların müsaitlik durumu anlık güncellenir
- 👤 **Profil yönetimi** — bilgileri düzenleme, ödünç alınan kitapları görme
- 🛡️ **Yönetim paneli** — kullanıcı listesi, ödünç kitaplar, kullanıcıyı admin yapma, kitabı zorla iade
- 🌗 **Karanlık / Aydınlık tema** — tercih localStorage'da hatırlanır
- 📱 **Duyarlı (responsive) tasarım** — mobil ve masaüstü uyumlu
- 🔒 **Korumalı rotalar** — giriş yapılmadan erişilemez; panel yalnızca yöneticilere açık

---

## 🖼️ Ekran Görüntüleri

| Giriş (Kullanıcı / Admin sekmeleri) | Ana Sayfa (Kitaplar) |
|---|---|
| ![Giriş](screenshots/login.jpg) | ![Ana Sayfa](screenshots/home.jpg) |

| Kitap Detay | Kayıt (Doğum Yılı + Sözleşme) |
|---|---|
| ![Kitap Detay](screenshots/book-detail.jpg) | ![Kayıt](screenshots/register.jpg) |

| Yönetim Paneli |
|---|
| ![Admin Panel](screenshots/admin.jpg) |

---

## 🔑 Demo Hesabı

**Yönetici (Admin) girişi** — giriş sayfasında **🛡️ Admin Girişi** sekmesini seçin:

| Alan | Değer |
|------|-------|
| Kullanıcı adı | `admin` |
| Şifre | `admin` |

> ⚠️ Bu şifre yalnızca demo amaçlıdır; gerçek bir uygulamada güçlü bir parola kullanılmalıdır.

Normal kullanıcı için **Kayıt Ol** sayfasından yeni bir hesap oluşturabilirsiniz (geçerli 11 haneli bir TC ve 18+ bir doğum yılı yeterlidir).

---

## 🛠️ Teknolojiler

- **[Next.js 15](https://nextjs.org/)** (App Router)
- **[React 19](https://react.dev/)** — Hooks + Context API (`AuthContext`, `ThemeContext`)
- **JavaScript** (TypeScript kullanılmadı)
- **localStorage** — kalıcı veri katmanı (backend/veritabanı yok)
- **CSS Değişkenleri** — tema yönetimi, harici UI kütüphanesi yok
- **[Vercel](https://vercel.com/)** — dağıtım (GitHub'a her push otomatik deploy)

---

## 🗃️ Veri Yapıları (localStorage)

Uygulama bir veritabanı kullanmaz; tüm veriler tarayıcının `localStorage`'ında JSON olarak saklanır. Dört anahtar vardır:

| Anahtar | İçerik |
|---------|--------|
| `library_users` | Kayıtlı kullanıcıların dizisi |
| `library_books` | Kitapların dizisi (müsaitlik/ödünç durumu dahil) |
| `library_session` | O an giriş yapmış kullanıcının `id`'si (yoksa `null`) |
| `library_theme` | Seçili tema (`"light"` / `"dark"`) |

### 👤 Kullanıcı (`library_users` içindeki bir kayıt)

```json
{
  "id": 1752048000000,
  "ad": "Ahmet",
  "soyad": "Yılmaz",
  "tc": "12345678901",
  "dogumYili": 1995,
  "kullaniciAdi": "ahmet",
  "sifreHash": "1f9a2c",
  "rol": "user"
}
```

Uygulama ilk açıldığında otomatik oluşturulan **yönetici** kaydı:

```json
{
  "id": 1,
  "ad": "Admin",
  "soyad": "Yönetici",
  "tc": "",
  "dogumYili": null,
  "kullaniciAdi": "admin",
  "sifreHash": "0002d3",
  "rol": "admin"
}
```

| Alan | Açıklama |
|------|----------|
| `id` | Benzersiz kimlik (kayıt anındaki zaman damgası; admin için `1`) |
| `tc` | 11 haneli TC Kimlik No (metin olarak) |
| `dogumYili` | Doğum yılı (sayı); 18 yaş kontrolünde kullanılır |
| `sifreHash` | Şifrenin hash'lenmiş hâli — **düz şifre asla saklanmaz** |
| `rol` | `"user"` veya `"admin"` — yetki seviyesi |

### 📖 Kitap (`library_books` içindeki bir kayıt)

```json
{
  "id": 1,
  "ad": "Suç ve Ceza",
  "yazar": "Fyodor Dostoyevski",
  "yayin": "İletişim Yayınları",
  "tur": "Roman",
  "yil": 1866,
  "sayfa": 687,
  "kapak": "https://covers.openlibrary.org/b/id/8091016-L.jpg",
  "ozet": "Yoksul bir öğrencinin işlediği cinayetin ardından vicdanıyla giriştiği sarsıcı hesaplaşma.",
  "aciklama": "Petersburg'da yaşayan eski hukuk öğrencisi Raskolnikov, ... insan vicdanının derinliklerine iner.",
  "available": true,
  "oduncAlanKullaniciId": null
}
```

| Alan | Açıklama |
|------|----------|
| `available` | Kitap müsait mi (`true`) yoksa ödünçte mi (`false`) |
| `oduncAlanKullaniciId` | Kitabı ödünç alan kullanıcının `id`'si; müsaitse `null` |
| `ozet` / `aciklama` | Detay sayfasında gösterilen kısa özet ve uzun açıklama |

> Bir kullanıcı kitabı ödünç aldığında `available` `false` olur ve `oduncAlanKullaniciId` o kullanıcının `id`'sine ayarlanır; iade edildiğinde tekrar `true` / `null` olur.

---

## 💻 Yerelde Çalıştırma

```bash
# Depoyu klonla
git clone https://github.com/ycihan0/libraryWithClaoud.git
cd libraryWithClaoud

# Bağımlılıkları kur
npm install

# Geliştirme sunucusunu başlat
npm run dev
```

Ardından tarayıcıda **http://localhost:3000** adresini aç.

Üretim derlemesi için:

```bash
npm run build
npm start
```

---

## 📁 Proje Yapısı

```
library/
├── app/
│   ├── layout.js          # Kök yerleşim (Provider'lar + Header)
│   ├── page.js            # Ana sayfa — kitap arama/listeleme
│   ├── login/             # Giriş (Kullanıcı / Admin sekmeleri)
│   ├── register/          # Kayıt (doğum yılı + sözleşme + 18 yaş)
│   ├── profile/           # Profil ve ödünç kitaplar
│   ├── book/[id]/         # Kitap detay sayfası
│   ├── admin/             # Yönetim paneli
│   └── globals.css        # Tüm stiller (tema değişkenleri dahil)
├── components/            # Header, BookCard, SearchBar, ThemeToggle,
│                          # ProtectedRoute, AdminRoute
├── context/              # AuthContext, ThemeContext
├── lib/                  # storage (localStorage), hash, validateTC
└── data/                 # books.js (örnek kitap verisi)
```

---

## 📝 Notlar

- Veriler tarayıcının **localStorage**'ında tutulur; farklı bir tarayıcı/cihazda veriler paylaşılmaz.
- Uygulama ilk açıldığında örnek kitaplar ve `admin` hesabı otomatik oluşturulur (seed).
- Şifreler basit bir hash ile saklanır — bu bir **demo** olduğundan üretim düzeyinde güvenli değildir.

---

<p align="center">Claude Code ile geliştirilmiştir 🤖</p>

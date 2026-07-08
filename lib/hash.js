// Basit, bağımlılıksız şifre hash fonksiyonu (djb2 varyantı).
// ⚠️ Yalnızca demo amaçlı — gerçek üretimde bcrypt vb. + backend kullanılmalı.
export function hashPassword(sifre) {
  const str = String(sifre ?? "");
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 33) ^ str.charCodeAt(i);
  }
  // İşaretsiz 32-bit değere çevirip hex olarak döndür
  return (hash >>> 0).toString(16);
}

export function verifyPassword(sifre, hash) {
  return hashPassword(sifre) === hash;
}

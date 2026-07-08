/** @type {import('next').NextConfig} */
const nextConfig = {
  // Kapak görselleri harici (Open Library) linklerden geldiği için
  // basit <img> etiketi kullanıyoruz; next/image domain ayarı gerekmiyor.

  // Sol alttaki Next.js dev göstergesini (amblem) gizle.
  devIndicators: false,
};

export default nextConfig;

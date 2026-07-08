"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

// Giriş yapılmamışsa /login'e yönlendirir.
// Oturum kontrolü tamamlanana kadar (loading) yükleniyor ekranı gösterir.
export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.replace("/login");
    }
  }, [loading, isAuthenticated, router]);

  if (loading) {
    return <div className="page-loading">Yükleniyor…</div>;
  }

  if (!isAuthenticated) {
    return null; // yönlendirme gerçekleşene kadar boş
  }

  return children;
}

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

// Yalnızca yönetici (rol === "admin") erişebilir.
// Giriş yoksa /login'e, giriş var ama admin değilse ana sayfaya yönlendirir.
export default function AdminRoute({ children }) {
  const { isAuthenticated, isAdmin, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!isAuthenticated) {
      router.replace("/login");
    } else if (!isAdmin) {
      router.replace("/");
    }
  }, [loading, isAuthenticated, isAdmin, router]);

  if (loading) {
    return <div className="page-loading">Yükleniyor…</div>;
  }

  if (!isAuthenticated || !isAdmin) {
    return null; // yönlendirme gerçekleşene kadar boş
  }

  return children;
}

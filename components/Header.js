"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import ThemeToggle from "@/components/ThemeToggle";

export default function Header() {
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const router = useRouter();

  function handleLogout() {
    logout();
    router.push("/login");
  }

  return (
    <header className="header">
      <div className="header-inner">
        <Link href="/" className="brand">
          📚 Kütüphane
        </Link>

        <nav className="header-actions">
          <ThemeToggle />

          {isAuthenticated && (
            <>
              <span className="header-user">Merhaba, {user.ad}</span>
              {isAdmin && (
                <Link href="/admin" className="btn btn-ghost">
                  Admin Panel
                </Link>
              )}
              <Link href="/profile" className="btn btn-ghost">
                Profilim
              </Link>
              <button className="btn btn-outline" onClick={handleLogout}>
                Çıkış
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

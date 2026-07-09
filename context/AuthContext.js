"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  getSession,
  setSession,
  clearSession,
  findUserById,
  findUserByUsername,
  addUser,
  updateUser,
  getUsers,
  seedAdmin,
} from "@/lib/storage";
import { hashPassword, verifyPassword } from "@/lib/hash";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // ilk oturum kontrolü tamamlanana kadar

  // İlk yüklemede yönetici hesabını garanti et, ardından oturumu geri yükle
  useEffect(() => {
    seedAdmin();
    const activeId = getSession();
    if (activeId !== null) {
      const found = findUserById(activeId);
      if (found) setUser(found);
      else clearSession();
    }
    setLoading(false);
  }, []);

  function register({ ad, soyad, tc, dogumYili, kullaniciAdi, sifre, sozlesmeKabul }) {
    ad = String(ad ?? "").trim();
    soyad = String(soyad ?? "").trim();
    tc = String(tc ?? "").trim();
    kullaniciAdi = String(kullaniciAdi ?? "").trim();
    sifre = String(sifre ?? "");
    const yil = Number(dogumYili);

    if (!ad || !soyad || !tc || !dogumYili || !kullaniciAdi || !sifre) {
      return { ok: false, error: "Lütfen tüm alanları doldurun." };
    }
    if (sifre.length < 4) {
      return { ok: false, error: "Şifre en az 4 karakter olmalı." };
    }
    if (!yil || Number.isNaN(yil)) {
      return { ok: false, error: "Lütfen doğum yılınızı seçin." };
    }
    // 18 yaş kontrolü — yalnızca yıl bilgisine göre.
    const yas = new Date().getFullYear() - yil;
    if (yas < 18) {
      return { ok: false, error: "18 yaşından küçükler kayıt olamaz." };
    }
    if (!sozlesmeKabul) {
      return { ok: false, error: "Kullanıcı sözleşmesini kabul etmelisiniz." };
    }
    if (findUserByUsername(kullaniciAdi)) {
      return { ok: false, error: "Bu kullanıcı adı zaten alınmış." };
    }
    if (getUsers().some((u) => u.tc === tc)) {
      return { ok: false, error: "Bu TC ile daha önce kayıt yapılmış." };
    }

    const newUser = {
      id: Date.now(),
      ad,
      soyad,
      tc,
      dogumYili: yil,
      kullaniciAdi,
      sifreHash: hashPassword(sifre),
      rol: "user",
    };
    addUser(newUser);
    return { ok: true };
  }

  function login(kullaniciAdi, sifre) {
    const found = findUserByUsername(kullaniciAdi);
    if (!found || !verifyPassword(sifre, found.sifreHash)) {
      return { ok: false, error: "Kullanıcı adı veya şifre hatalı." };
    }
    setSession(found.id);
    setUser(found);
    return { ok: true, rol: found.rol || "user" };
  }

  function logout() {
    clearSession();
    setUser(null);
  }

  // Profil bilgilerini güncelle (ad, soyad, kullaniciAdi vb.)
  function updateProfile(patch) {
    if (!user) return { ok: false, error: "Oturum yok." };

    if (patch.kullaniciAdi) {
      const existing = findUserByUsername(patch.kullaniciAdi);
      if (existing && existing.id !== user.id) {
        return { ok: false, error: "Bu kullanıcı adı zaten alınmış." };
      }
    }
    const updated = updateUser(user.id, patch);
    if (!updated) return { ok: false, error: "Kullanıcı bulunamadı." };
    setUser(updated);
    return { ok: true };
  }

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    isAdmin: user?.rol === "admin",
    register,
    login,
    logout,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth, AuthProvider içinde kullanılmalı.");
  return ctx;
}

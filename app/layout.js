import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import Header from "@/components/Header";

export const metadata = {
  title: "Kütüphane Uygulaması",
  description: "localStorage tabanlı kütüphane yönetim demosu",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <AuthProvider>
            <Header />
            <main className="main">{children}</main>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

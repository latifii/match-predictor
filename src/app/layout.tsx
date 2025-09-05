// ===== IMPORTS & DEPENDENCIES =====
import type { Metadata } from "next";
import "@ant-design/v5-patch-for-react-19";
import "./globals.css";

import { AntdRegistry } from "@ant-design/nextjs-registry";
import { yekanweb } from "@/data/fonts";
import { ConfigProvider, theme as antdTheme } from "antd";
import { Header } from "./_components/header";
import { ReactQueryProvider } from "@/providers/react-query-provider";
import { ToastProvider } from "@/providers/toast-provider";
import { UserProvider } from "@/context/user-context";

// ===== CONFIGURATION & CONSTANTS =====
export const metadata: Metadata = {
  title: "پیش‌ بینی فوتبال",
  description: "پیش بینی فوتبال لیگ‌های خارجی",
};

const { defaultAlgorithm } = antdTheme;

// ===== ROOT LAYOUT =====
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html dir="rtl" lang="fa" className={yekanweb.className}>
      <body>
        <AntdRegistry>
          <ConfigProvider
            direction="rtl"
            theme={{
              algorithm: [defaultAlgorithm],
              token: {
                colorPrimary: "#00345e",
                borderRadius: 8,
                fontFamily: "yekanweb",
              },
            }}
          >
            <ReactQueryProvider>
              <UserProvider>
                <div className="min-h-screen flex flex-col bg-background text-foreground">
                  <Header />
                  <main className="flex-1 container mx-auto px-4 py-6">
                    {children}
                  </main>
                </div>
              </UserProvider>
            </ReactQueryProvider>
            <ToastProvider />
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}

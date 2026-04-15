import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ModeToggle } from "@/components/mode-toggle";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Godraj Egg",
  description: "Godraj Egg Production Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex flex-col min-h-screen">
            <header className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center gap-4">
                <h1 className="text-2xl font-bold">Godraj Egg</h1>
                <a href="/standards" className="text-lg font-medium text-muted-foreground transition-colors hover:text-foreground">Standards</a>
              </div>
              <ModeToggle />
            </header>
            <main className="flex-grow p-4">{children}</main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

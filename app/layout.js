import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";

export const metadata = {
  title: "SERP_Intel — Competitive SEO Intelligence",
  description:
    "On-demand competitor keyword ranking intelligence with AI Overview tracking, LLM insights, and pitch-ready PDF export.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}

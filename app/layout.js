import "./globals.css";

export const metadata = {
  title: "SERP_Intel — Competitor Intelligence Dashboard",
  description:
    "On-demand competitor keyword ranking intelligence with AI Overview tracking and LLM insights.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}

import "./globals.css";

export const metadata = {
  title: "Syed Shahab | Portfolio",
  description: "Professional Portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

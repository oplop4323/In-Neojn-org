import "./globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import ClientProviderWrapper from "./ClientProviderWrapper"; // ← IMPORT

export const metadata = {
  title: "School Management System",
  description: "Role-based sidebar demo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ClientProviderWrapper>{children}</ClientProviderWrapper>
      </body>
    </html>
  );
}

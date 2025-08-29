import "./globals.css";

export const metadata = {
  title: "Viscadia",
  description: "Viscadia",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}

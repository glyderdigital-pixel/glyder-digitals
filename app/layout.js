import "./globals.css";

export const metadata = {
  title: "Glider Digitals | Digital Marketing Agency",
  description:
    "Glider Digitals provides web development, SEO, social media management, graphic design and digital marketing services.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
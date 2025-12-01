import "./globals.css";

export const metadata = {
  title: "big Christmas tree",
  description: "A luxurious, black landing page featuring a grand hyper?realistic Christmas tree.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

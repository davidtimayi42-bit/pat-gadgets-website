import "./globals.css";

export const metadata = {
  title: "PAT GADGETS | Gadgets Made Easy",
  description:
    "Shop phones, laptops, tablets, gaming gadgets and accessories at PAT GADGETS."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
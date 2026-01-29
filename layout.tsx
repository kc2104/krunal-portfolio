import "./globals.css";
import Cursor from "@/components/Cursor";

export const metadata = {
  title: "Krunal Chauhan | Portfolio",
  description: "Content Creator · AI Prompt Maker · Graphic Designer",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="overflow-x-hidden">
        <Cursor />
        {children}
      </body>
    </html>
  );
}

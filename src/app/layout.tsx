import type { Metadata } from "next";
import "./globals.css";
import ClientBody from "./ClientBody";

export const metadata: Metadata = {
  title: "Pou - The Virtual Pet In All Of Us",
  description: "POU isn't just a virtual pet. POU is a legend. A cultural icon. Now back as a memecoin!",
  icons: {
    icon: "https://ext.same-assets.com/2724122922/219538742.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ClientBody>{children}</ClientBody>
    </html>
  );
}

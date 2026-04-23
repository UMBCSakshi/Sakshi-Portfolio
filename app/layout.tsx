import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sakshi Portfolio Clone',
  description: 'Runtime proxy clone of sakshiguides.framer.website',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

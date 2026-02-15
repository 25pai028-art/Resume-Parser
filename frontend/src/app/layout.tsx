import type { Metadata } from 'next';
import '../globals.css';

export const metadata: Metadata = {
  title: 'Resume Parser - HR Screening Tool',
  description: 'Advanced resume parser for HR managers using NLP technology',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import React from 'react';
import type { Metadata } from 'next';

import './globals.css';
import Footer from '@/components/footer';
import Navbar from '@/components/navbar';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});
export const metadata: Metadata = {
  title: 'Health First Priority',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={inter.variable}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

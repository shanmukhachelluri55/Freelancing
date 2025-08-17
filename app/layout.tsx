import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Shanmukha Chelluri - Full-Stack Software Engineer',
  description: 'Professional freelancing website of Shanmukha Chelluri, a results-driven Software Development Engineer specializing in React.js, Node.js, and scalable business solutions.',
  keywords: 'full-stack developer, software engineer, React.js, Node.js, freelancer, web development, business solutions',
  openGraph: {
    title: 'Shanmukha Chelluri - Full-Stack Software Engineer',
    description: 'Professional freelancing services for scalable web applications and business management solutions',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
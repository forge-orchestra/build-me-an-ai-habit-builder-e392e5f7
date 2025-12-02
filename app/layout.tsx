import React from 'react';
import { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { LucideIcon } from 'lucide-react';
import { AppProps } from 'next/app';
import { useRouter } from 'next/router';
import { GlobalProvider } from '../context/GlobalProvider';
import '../styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Forge App - AI Habit Builder',
  description: 'Create and maintain positive habits with AI-powered recommendations and progress tracking.',
  keywords: ['AI', 'Habit Builder', 'Progress Tracking', 'Personalized Recommendations'],
  author: 'Forge App Team',
  viewport: 'width=device-width, initial-scale=1.0',
};

const Layout: React.FC<AppProps> = ({ Component, pageProps }) => {
  const router = useRouter();

  return (
    <html lang="en" className={inter.variable}>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
        <meta name="keywords" content={metadata.keywords.join(', ')} />
        <meta name="author" content={metadata.author} />
      </head>
      <body className="bg-gray-100 text-gray-900">
        <GlobalProvider>
          <header className="bg-white shadow-md">
            <nav className="container mx-auto flex justify-between items-center p-4">
              <div className="text-xl font-bold">Forge App</div>
              <ul className="flex space-x-4">
                <li>
                  <a href="/" className="hover:text-blue-500">Home</a>
                </li>
                <li>
                  <a href="/community" className="hover:text-blue-500">Community</a>
                </li>
                <li>
                  <a href="/dashboard" className="hover:text-blue-500">Dashboard</a>
                </li>
              </ul>
            </nav>
          </header>
          <main className="container mx-auto p-4">
            <Component {...pageProps} />
          </main>
          <footer className="bg-white shadow-md mt-8">
            <div className="container mx-auto p-4 text-center">
              <p>&copy; {new Date().getFullYear()} Forge App. All rights reserved.</p>
              <div className="flex justify-center space-x-4 mt-2">
                <a href="https://twitter.com" aria-label="Twitter">
                  <LucideIcon name="twitter" className="w-5 h-5 hover:text-blue-500" />
                </a>
                <a href="https://facebook.com" aria-label="Facebook">
                  <LucideIcon name="facebook" className="w-5 h-5 hover:text-blue-500" />
                </a>
                <a href="https://instagram.com" aria-label="Instagram">
                  <LucideIcon name="instagram" className="w-5 h-5 hover:text-blue-500" />
                </a>
              </div>
            </div>
          </footer>
        </GlobalProvider>
      </body>
    </html>
  );
};

export default Layout;
import type { Metadata } from 'next';
import { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'School Management System',
  description: 'Attendance, behavior, and detention tracking system',
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
          <nav className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                <div className="flex items-center gap-8">
                  <h1 className="text-2xl font-bold text-blue-600">SMS</h1>
                  <div className="hidden md:flex gap-6">
                    <a href="/" className="text-gray-700 hover:text-blue-600 transition">Dashboard</a>
                    <a href="/students" className="text-gray-700 hover:text-blue-600 transition">Students</a>
                    <a href="/behaviour" className="text-gray-700 hover:text-blue-600 transition">Behaviour</a>
                    <a href="/pa" className="text-gray-700 hover:text-blue-600 transition">PA System</a>
                  </div>
                </div>
              </div>
            </div>
          </nav>
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

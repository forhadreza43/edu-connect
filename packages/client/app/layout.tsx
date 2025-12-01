import type { Metadata } from 'next';
import { Geist, Geist_Mono, Poppins } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/sonner';
import { cn } from '@/lib/utils';

const geistSans = Geist({
   variable: '--font-geist-sans',
   subsets: ['latin'],
});

const geistMono = Geist_Mono({
   variable: '--font-geist-mono',
   subsets: ['latin'],
});
const poppins = Poppins({
   variable: '--font-poppins',
   subsets: ['latin'],
   weight: ['400', '700'],
});

export const metadata: Metadata = {
   title: 'EduConnect - A learning platform',
   description: 'A platform to connect and learn together',
};

export default function RootLayout({
   children,
}: Readonly<{
   children: React.ReactNode;
}>) {
   return (
      <html lang="en">
         <body
            className={cn(
               poppins.variable,
               geistSans.variable,
               geistMono.variable,
               'antialiased'
            )}
         >
            {children}
            <Toaster position="top-center" richColors />
         </body>
      </html>
   );
}

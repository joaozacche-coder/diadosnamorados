
import type { Metadata } from 'next';
import { Inter, Space_Grotesk, Bebas_Neue, Caveat } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space' });
const bebasNeue = Bebas_Neue({ weight: '400', subsets: ['latin'], variable: '--font-bebas' });
const caveat = Caveat({ subsets: ['latin'], variable: '--font-caveat' });

export const metadata: Metadata = {
  title: 'EDIÇÃO ESPECIAL 💌 | Para Você',
  description: 'Um site feito por alguém que te ama demais.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${spaceGrotesk.variable} ${bebasNeue.variable} ${caveat.variable}`}>
      <body className="font-body">
        {children}
        <Toaster />
        <div className="noise-overlay" />
      </body>
    </html>
  );
}

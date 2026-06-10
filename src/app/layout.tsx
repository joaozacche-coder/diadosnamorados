import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pétalas de Papel',
  description: 'Um presente especial feito com amor.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Dancing+Script:wght@400;700&family=Lato:wght@300;400&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-[#FDF6EE] text-[#2C1810]">
        {children}
      </body>
    </html>
  );
}

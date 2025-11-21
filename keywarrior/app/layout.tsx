import type { Metadata } from 'next';
import { Roboto_Flex } from 'next/font/google';
import './globals.css';

const robotoFlex = Roboto_Flex({
  variable: '--font-roboto-flex',
  subsets: ['latin'],
  display: 'swap',
  axes: ['wdth', 'slnt', 'opsz'],
});

export const metadata: Metadata = {
  title: 'Miles KeyBoard',
  description: 'We are redesigning the way we develop',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body className={`${robotoFlex.variable} antialiased`}>{children}</body>
    </html>
  );
}
